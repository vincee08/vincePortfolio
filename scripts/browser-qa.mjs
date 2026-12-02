import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const output = mkdtempSync(path.join(tmpdir(), "portfolio-browser-qa-"));
const port = 9228;
const chrome = spawn(chromePath, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", `--remote-debugging-port=${port}`, `--user-data-dir=${path.join(output, "chrome")}`, "about:blank"], { windowsHide: true, stdio: "ignore" });
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function connect() {
  let target;
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const pages = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      target = pages.find((page) => page.type === "page");
      if (target) break;
    } catch { /* Chrome is starting. */ }
    await pause(100);
  }
  if (!target) throw new Error("Chrome debugging endpoint did not start");
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener("open", resolve, { once: true }); socket.addEventListener("error", reject, { once: true }); });
  let id = 0;
  const pending = new Map();
  const errors = [];
  const failedResponses = [];
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    }
    if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.text);
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") errors.push(message.params.args.map((arg) => arg.value ?? arg.description).join(" "));
    if (message.method === "Network.responseReceived" && message.params.response.status >= 400) failedResponses.push({ status: message.params.response.status, url: message.params.response.url });
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const key = ++id;
    pending.set(key, { resolve, reject });
    socket.send(JSON.stringify({ id: key, method, params }));
    setTimeout(() => { if (pending.has(key)) { pending.delete(key); reject(new Error(`${method} timed out`)); } }, 10000);
  });
  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  return { socket, send, evaluate, errors, failedResponses };
}

async function main() {
  const { socket, send, evaluate, errors, failedResponses } = await connect();
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const resize = (width, height = 900) => send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  const media = (name, value) => send("Emulation.setEmulatedMedia", { features: [{ name, value }] });
  const key = async (name, code, modifiers = 0) => {
    const text = name === "Enter" ? "\r" : name === " " ? " " : undefined;
    for (const type of ["keyDown", "keyUp"]) {
      await send("Input.dispatchKeyEvent", { type, key: name, code: name === " " ? "Space" : name, modifiers, windowsVirtualKeyCode: code, text: type === "keyDown" ? text : undefined });
    }
  };
  const check = async (expression, message) => assert(await evaluate(expression), message);
  const screenshot = async (name) => {
    const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
    writeFileSync(path.join(output, name + ".png"), Buffer.from(data, "base64"));
  };
  const go = async (id) => {
    await evaluate("document.getElementById(" + JSON.stringify(id) + ").scrollIntoView()");
    await pause(140);
  };
  const waitFor = async (expression, message) => {
    for (let attempt = 0; attempt < 100; attempt += 1) {
      if (await evaluate(expression)) return;
      await pause(100);
    }
    throw new Error(message);
  };

  try {
    await send("Page.enable");
    await send("Runtime.enable");
    await send("Network.enable");
    await send("Network.setBlockedURLs", { urls: ["https://api.web3forms.com/*"] });
    // Requests to the contact provider stay in this page. An unexpected live contact request fails QA.
    await send("Page.addScriptToEvaluateOnNewDocument", { source: "(" + (() => {
      const browserFetch = window.fetch.bind(window);
      const formQA = window.formQA = { requests: [], succeed: false };
      window.fetch = (input, options) => {
        if (input !== "https://api.web3forms.com/submit") return browserFetch(input, options);
        const { name, email, subject, message } = JSON.parse(options.body);
        formQA.requests.push({ name, email, subject, message });
        return new Promise((resolve) => setTimeout(() => resolve(new Response(
          JSON.stringify({ success: formQA.succeed }), { status: formQA.succeed ? 200 : 503 },
        )), 300));
      };
    }).toString() + ")()" });
    await resize(1440);
    await media("prefers-color-scheme", "dark");
    await send("Page.navigate", { url: process.env.PORTFOLIO_QA_URL ?? "http://127.0.0.1:3000/" });
    await waitFor("document.readyState === 'complete' && document.querySelector('.contact-form')?.noValidate", "Portfolio did not hydrate");
    await check("document.title.includes('Vince Buladaco') && document.querySelectorAll('h1').length === 1", "Page title or main heading is missing");
    await check("[...document.querySelectorAll('a[href^=\"#\"]')].every(link => document.getElementById(link.hash.slice(1)))", "Invalid anchor target");
    await check("new Set([...document.querySelectorAll('[id]')].map(element => element.id)).size === document.querySelectorAll('[id]').length", "Duplicate IDs");
    await check("document.querySelectorAll('.case-study').length === 3 && document.querySelectorAll('.project-card').length === 4 && !document.querySelector('#testimonials') && document.querySelectorAll('.credential-card').length === 12", "Portfolio content counts or testimonials state changed");
    await check("document.querySelectorAll('.tech-list li').length === 18 && document.querySelectorAll('.tech-mark').length === 18 && document.querySelectorAll('img.tech-mark').length === 16", "A technology name or logo is missing");
    await check("document.querySelector('.timeline-entry:first-child h3').textContent === 'IT Instructor' && document.querySelector('.timeline-entry:first-child .timeline-year').textContent === '2026–Present' && document.querySelectorAll('.timeline-links a').length === 5", "Timeline is missing its latest role or project links");
    await check("[...document.querySelectorAll('.work-card-media img, .credential-image img')].every(image => getComputedStyle(image).objectFit === 'cover')", "A work or certificate preview does not fill its frame");

    const widths = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
    for (const theme of ["dark", "light"]) {
      await media("prefers-color-scheme", theme);
      await waitFor("document.documentElement.classList.contains('" + theme + "')", "System theme did not change");
      for (const width of widths) {
        await resize(width);
        await pause(75);
        await check("document.documentElement.scrollWidth <= innerWidth && document.body.scrollWidth <= innerWidth", "Horizontal overflow at " + width + " in " + theme);
        const caseStudyColumns = width >= 1024 ? 3 : width >= 640 ? 2 : 1;
        const projectColumns = width >= 640 ? 2 : 1;
        await check(`getComputedStyle(document.querySelector('.case-study-grid')).gridTemplateColumns.split(' ').length === ${caseStudyColumns} && getComputedStyle(document.querySelector('.project-grid')).gridTemplateColumns.split(' ').length === ${projectColumns}`, "Work grid columns at " + width + " in " + theme);
        if ([390, 768, 1440].includes(width)) await screenshot("hero-" + theme + "-" + width);
      }
    }
    await key("Tab", 9);
    await check("document.activeElement.matches('.site-skip-link:focus-visible')", "Skip link is not visible on focus");
    await key("Enter", 13);
    await check("document.activeElement.id === 'main-content'", "Skip link did not focus main");
    await evaluate("document.querySelector('.theme-toggle').click()");
    await send("Page.reload");
    await waitFor("document.querySelector('.contact-form')?.noValidate && localStorage.getItem('theme') === 'dark' && document.documentElement.classList.contains('dark')", "Theme preference did not survive reload");

    await resize(390, 844);
    await evaluate("document.querySelector('.mobile-menu-trigger').click()");
    await check("document.querySelector('.mobile-navigation').open && document.querySelector('.mobile-menu-trigger').ariaExpanded === 'true' && document.activeElement.ariaLabel === 'Close navigation menu' && getComputedStyle(document.documentElement).overflow === 'hidden'", "Mobile menu did not open with focus and scroll lock");
    await screenshot("mobile-menu");
    await key("Tab", 9, 8);
    await key("Tab", 9, 8);
    await check("document.activeElement.closest('.mobile-navigation') !== null && document.activeElement.getAttribute('href') === '#contact'", "Mobile menu did not contain focus");
    await key("Escape", 27);
    await waitFor("!document.querySelector('.mobile-navigation').open && document.querySelector('.mobile-menu-trigger').ariaExpanded === 'false' && document.activeElement.matches('.mobile-menu-trigger')", "Mobile menu did not restore focus after Escape");
    await evaluate("document.querySelector('.mobile-menu-trigger').click(); document.querySelector('.mobile-navigation a[href=\"#projects\"]').click()");
    await waitFor("location.hash === '#projects' && document.activeElement.id === 'projects' && !document.querySelector('.mobile-navigation').open && getComputedStyle(document.documentElement).overflow !== 'hidden'", "Mobile section link did not close the menu and focus the section");
    await check("document.querySelector('#projects').getBoundingClientRect().top >= document.querySelector('.site-header').getBoundingClientRect().bottom", "Sticky header obscures the anchor");
    await evaluate("history.back()");
    await waitFor("location.hash === '#main-content' || location.hash === ''", "Back did not restore the previous hash");
    await evaluate("document.querySelector('.mobile-menu-trigger').click()");
    await resize(844, 390);
    await check("document.querySelector('.mobile-navigation').open && document.documentElement.scrollWidth <= innerWidth", "Mobile menu does not fit landscape");
    await resize(1440);
    await waitFor("!document.querySelector('.mobile-navigation').open && document.activeElement.matches('.theme-toggle')", "Menu focus was lost crossing the desktop breakpoint");
    await evaluate("document.querySelector('.desktop-navigation a[href=\"#services\"]').click()");
    await waitFor("document.querySelector('.desktop-navigation a[href=\"#services\"]').getAttribute('aria-current') === 'location'", "Desktop active section did not follow navigation");
    await evaluate("location.hash = '#certifications'");
    await waitFor("document.querySelector('.desktop-navigation a[href=\"#certifications\"]').getAttribute('aria-current') === 'location'", "Deep link did not activate Credentials");

    await go("projects");
    await screenshot("work-desktop");
    await evaluate("document.querySelector('.project-details summary').focus()");
    await check("document.activeElement.matches('.project-details summary:focus-visible')", "Project highlights are missing visible keyboard focus");
    await key(" ", 32);
    await waitFor("document.querySelector('.project-details').open", "Project highlights did not open from the keyboard");
    await check("document.querySelector('.case-study').getBoundingClientRect().height > document.querySelectorAll('.case-study')[1].getBoundingClientRect().height", "Opening highlights stretched a neighboring case study");
    await key(" ", 32);
    await waitFor("!document.querySelector('.project-details').open", "Project highlights did not close from the keyboard");

    await go("certifications");
    await evaluate("document.querySelector('.credential-trigger').focus()");
    await key("Enter", 13);
    await check("document.querySelector('.credential-dialog').open && document.activeElement.ariaLabel === 'Close certificate' && document.querySelector('.credential-dialog').getAttribute('aria-labelledby') === 'credential-dialog-title'", "Certificate dialog did not open with correct focus and label");
    await waitFor("document.querySelector('.credential-dialog img').naturalWidth > 0", "Enlarged certificate did not load");
    await check("(() => { const image = document.querySelector('.credential-dialog img'); const bounds = image.getBoundingClientRect(); return Math.abs(bounds.width / bounds.height - image.naturalWidth / image.naturalHeight) < .02; })()", "Enlarged certificate lost its original proportions");
    await screenshot("certificate-desktop");
    await key("Escape", 27);
    await waitFor("!document.querySelector('.credential-dialog').open && document.activeElement.matches('.credential-trigger')", "Certificate dialog did not restore focus");
    await evaluate("document.querySelector('.credential-trigger').click();");
    await waitFor("document.querySelector('.credential-dialog').open", "Certificate did not reopen");
    await evaluate("document.querySelector('.credential-dialog button').click()");
    await waitFor("!document.querySelector('.credential-dialog').open", "Certificate close button failed");

    await resize(390, 844);
    await media("prefers-reduced-motion", "reduce");
    await go("journey");
    await check("getComputedStyle(document.querySelector('.timeline')).animationName === 'none'", "Timeline animates in reduced motion");
    await evaluate("document.querySelector('.timeline-links a').click()");
    await waitFor("location.hash === '#aquacare-case-title' && document.activeElement.id === 'aquacare-case-title'", "Journey link did not focus its project");
    await go("contact");
    await screenshot("contact-phone");
    await check("[...document.querySelectorAll('.field')].every(field => field.labels.length === 1)", "Contact field missing a visible label");
    await evaluate("document.querySelector('.contact-form button[type=submit]').click()");
    await waitFor("document.activeElement.id === 'contact-name' && document.querySelectorAll('.field[aria-invalid=true]').length === 4 && formQA.requests.length === 0", "Empty fields did not produce inline errors or focus the first field");
    await evaluate("document.getElementById('contact-email').value = 'invalid-email'; document.getElementById('contact-name').value = '   '; document.querySelector('.contact-form button[type=submit]').click()");
    await check("document.getElementById('contact-email-error').textContent.includes('format') && formQA.requests.length === 0", "Invalid or whitespace-only data reached the contact endpoint");
    await evaluate("Object.entries({name:' QA Example ', email:'qa@example.test', subject:' Local mock ', message:'Test only'}).forEach(([name,value]) => { document.getElementById('contact-' + name).value = value; }); document.querySelector('.contact-form button[type=submit]').click(); document.querySelector('.contact-form button[type=submit]').click()");
    await check("document.querySelector('.form-status').dataset.state === 'pending' && formQA.requests.length === 1", "Submission lacks feedback or allowed a duplicate request");
    await waitFor("document.querySelector('.form-status').textContent.includes('couldn’t be sent') && document.getElementById('contact-name').value === ' QA Example '", "Failed submission did not retain form values");
    await evaluate("formQA.succeed = true; document.querySelector('.contact-form button[type=submit]').click()");
    await waitFor("document.querySelector('.form-status').dataset.state === 'success' && document.getElementById('contact-name').value === ''", "Successful submission did not clear the form");
    await check("formQA.requests.length === 2 && formQA.requests[1].name === 'QA Example' && formQA.requests[1].subject === 'Local mock'", "Submission payload was not trimmed");

    for (const id of ["top", "projects", "about", "tech-stack", "certifications"]) await go(id);
    await evaluate("[...document.images].forEach(image => { image.loading = 'eager'; })");
    await waitFor("[...document.images].every(image => image.complete && image.naturalWidth > 0)", "One or more portfolio images failed to load");
    assert(!errors.length && !failedResponses.length, JSON.stringify({ errors, failedResponses }));
    console.log("Passed " + widths.length + " widths in both themes, landscape, navigation, focus, theme persistence, project highlights, certificates, reduced motion, all images, and mocked contact validation/success/failure.");
  } finally {
    socket.close();
    chrome.kill();
    console.error("Screenshots: " + output);
  }
}

main().catch((error) => { console.error(error); chrome.kill(); process.exitCode = 1; });

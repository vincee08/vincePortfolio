import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const output = mkdtempSync(path.join(tmpdir(), "portfolio-browser-qa-"));
const baseUrl = process.env.PORTFOLIO_QA_URL ?? "http://127.0.0.1:3000/";
const siteUrl = "https://vince-portfolio-sable.vercel.app";
const featuredIds = ["aquacare", "almiraprints", "institute-awards"];
const caseStudies = {
  aquacare: "AquaCare",
  almiraprints: "AlmiraPrints",
  "institute-awards": "Institute Awards Online Platform",
  "kwentong-interaktibo": "Kwentong Interaktibo",
  "facial-attendance": "Smart Attendance",
  "coffee-pos": "Coffee Shop POS System",
  "hospital-management": "Hospital Management System",
};
const liveSites = {
  almiraprints: "https://almiraprints.vercel.app/",
  "institute-awards": "https://institute-awards-online-platform.vercel.app/",
};
const projectStatuses = {
  aquacare: ["Capstone", "Private"],
  almiraprints: ["Deployed"],
  "institute-awards": ["Deployed"],
  "kwentong-interaktibo": ["Completed", "Private"],
  "facial-attendance": ["Completed", "Private"],
  "coffee-pos": ["Completed", "Private"],
  "hospital-management": ["Completed", "Private"],
};
const catalogIds = [
  "almiraprints", "institute-awards", "aquacare", "kwentong-interaktibo",
  "facial-attendance", "coffee-pos", "hospital-management",
];
const illustrativeCovers = {
  "facial-attendance": "/assets/smart attendance.png",
  "coffee-pos": "/assets/coffee shop pos system.png",
  "hospital-management": "/assets/hospital management system.png",
};
const reportSections = [
  "executive-summary", "project-background", "problem-statement", "project-objectives",
  "users-and-stakeholders", "scope-and-limitations", "role-and-responsibilities", "technology-stack",
  "system-architecture", "key-features", "system-workflow", "implementation",
  "testing-and-validation", "results-and-impact", "future-and-conclusion",
];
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
    setTimeout(() => { if (pending.has(key)) { pending.delete(key); reject(new Error(`${method} timed out`)); } }, 10000).unref();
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
  const checkProjectIds = (ids) => check(
    "JSON.stringify([...document.querySelectorAll('[data-project]')].map(card => card.dataset.project)) === " + JSON.stringify(JSON.stringify(ids)),
    "Project count or order changed",
  );
  const checkLiveLinks = async () => {
    for (const [slug, liveUrl] of Object.entries(liveSites)) {
      await check("document.querySelector('[data-project=" + slug + "] a[target=_blank]')?.href === " + JSON.stringify(liveUrl), "Incorrect live link for " + slug);
      await check("Boolean(document.querySelector('[data-project=" + slug + "] a[href=\"/projects/" + slug + "\"]'))", "Missing case-study link for " + slug);
    }
  };
  const checkProjectStatus = async (slug, container) => {
    const root = `document.querySelector(${JSON.stringify(container)})`;
    const labels = await evaluate(`[...${root}.querySelectorAll('[data-project-status] li')].map(item => item.textContent.trim())`);
    assert(labels.join() === projectStatuses[slug].join(), "Incorrect status labels for " + slug);

    if (!liveSites[slug]) {
      await check(`![...${root}.querySelectorAll('a')].some(link => ['Live site', 'View source'].includes(link.textContent.trim()))`, "Private project exposed an access link for " + slug);
    }
  };
  const checkMetadata = async (pathname, title, hasImage) => {
    const canonical = JSON.stringify(new URL(pathname, siteUrl).href);
    await check("document.title.includes(" + JSON.stringify(title) + ") && document.querySelectorAll('main h1').length === 1", "Page title or main heading mismatch at " + pathname);
    await check("document.querySelector('link[rel=canonical]').href === " + canonical + " && new URL(document.querySelector('meta[property=\"og:url\"]').content).href === " + canonical, "Canonical or share URL mismatch at " + pathname);
    await check("document.querySelector('meta[name=description]').content === document.querySelector('meta[property=\"og:description\"]').content && document.querySelector('meta[property=\"og:title\"]').content === document.title", "Share title or description mismatch at " + pathname);
    await check("Boolean(document.querySelector('meta[property=\"og:image\"]')) === " + hasImage, "Share image metadata mismatch at " + pathname);
    if (hasImage) {
      const imageUrl = await evaluate("document.querySelector('meta[property=\"og:image\"]').content");
      assert(new URL(imageUrl).origin === siteUrl && (await fetch(new URL(new URL(imageUrl).pathname, baseUrl))).ok, "Share image file missing at " + pathname);
    }
  };
  const visit = async (pathname) => {
    await send("Page.navigate", { url: new URL(pathname, baseUrl).href });
    await waitFor("location.pathname === " + JSON.stringify(pathname) + " && document.readyState === 'complete' && Boolean(document.querySelector('main h1'))", "Page did not load at " + pathname);
  };

  try {
    await send("Page.enable");
    await send("Runtime.enable");
    await send("Network.enable");
    await send("Network.setBlockedURLs", { urls: ["https://api.web3forms.com/*"] });
    // Requests to the contact provider stay in this page. An unexpected live contact request fails QA.
    await send("Page.addScriptToEvaluateOnNewDocument", { source: "(" + (() => {
      const browserFetch = window.fetch.bind(window);
      const formQA = window.formQA = { requests: [], succeed: false, responseStatus: null };
      window.fetch = (input, options) => {
        if (input !== "https://api.web3forms.com/submit") return browserFetch(input, options);
        const { name, email, subject, message } = JSON.parse(options.body);
        formQA.requests.push({ name, email, subject, message });
        return new Promise((resolve) => setTimeout(() => resolve(new Response(
          JSON.stringify({ success: formQA.succeed }), { status: formQA.responseStatus ?? (formQA.succeed ? 200 : 503) },
        )), 300));
      };
    }).toString() + ")()" });
    await resize(1440);
    await media("prefers-color-scheme", "dark");
    await visit("/");
    await waitFor("document.readyState === 'complete' && document.querySelector('.contact-form')?.noValidate", "Portfolio did not hydrate");
    await check("document.title.includes('Vince Buladaco') && document.querySelectorAll('h1').length === 1", "Page title or main heading is missing");
    await check("document.querySelector('#top .hero-bio') && document.querySelector('main > #top + #about + #projects') && document.querySelector('#top .hero-project-link strong').textContent === '7'", "The Hero or About section order changed");
    await check(`(() => {
      const panel = document.querySelector('.hero-highlights');
      const rows = [...panel.querySelectorAll('li')].map(row => [...row.querySelectorAll('strong, span')].map(item => item.textContent.trim()).join('|'));
      return rows.join(';') === '7|Documented projects;IT Instructor|Aces Tagum College Inc.|2026–Present;BSIT Graduate|Davao del Norte State College|Master’s degree in progress;4+|Years of experience|Academic, internship & freelance development'
        && panel.querySelector('a').pathname === '/projects';
    })()`, "Hero highlights, reading order, or project catalog link changed");
    await check("!document.querySelector('#top').textContent.includes('PORTFOLIO') && getComputedStyle(document.querySelector('#top .hero-lighting[aria-hidden=true]'), '::before').backgroundImage.includes('radial-gradient')", "The Hero should use ambient lighting behind the portrait");
    await check("document.querySelector('#hero-heading').innerText === 'JOHN VINCENT\\nBULADACO'", "The Hero name should be displayed on two lines");
    await check("document.querySelector('#about-heading').textContent === 'I build digital systems that make everyday work easier.' && document.querySelector('#about').textContent.includes('My name is John Vincent Paquinol Buladaco, and I go by Vince.') && document.querySelector('#about').textContent.includes('Aces Tagum College Inc.') && document.querySelectorAll('#about [data-about-capabilities] h4').length === 6 && document.querySelectorAll('#about details[open]').length === 4", "About is missing its headline, biography, capabilities, or experience");
    await check("!document.querySelector('#about [data-about-sequence] img') && ['Education', 'Current role'].every(label => [...document.querySelectorAll('#about h3')].some(heading => heading.textContent === label))", "About should use a text-led introduction and two qualification groups");
    await check("document.querySelector('#about [data-about-capabilities] img')?.alt && document.querySelectorAll('#about aside [data-credential-id] img').length === 3", "Portfolio evidence is missing its project screenshot or certificate previews");
    const aboutExperience = await evaluate("[...document.querySelectorAll('#about ol summary strong')].map(title => title.textContent)");
    assert(aboutExperience.join('|') === ['IT Instructor', 'Freelance web developer', 'Programmer intern', 'Academic and technical development'].join('|'), "About experience should start with the current role");
    const aboutCaseStudies = await evaluate("[...document.querySelectorAll('#about ol a')].map(link => link.pathname)");
    assert(aboutCaseStudies.length === Object.keys(caseStudies).length && Object.keys(caseStudies).every(slug => aboutCaseStudies.includes('/projects/' + slug)), "About timeline project links are incomplete");
    const aboutCertificates = await evaluate("[...document.querySelectorAll('#about a[target=_blank]')].map(link => link.href)");
    assert(aboutCertificates.length === 3 && (await Promise.all(aboutCertificates.map(url => fetch(url)))).every(response => response.ok && response.headers.get('content-type')?.startsWith('image/')), "An About certificate image is unavailable");
    const services = await evaluate(`[...document.querySelectorAll('#services [data-service]')].map(service => ({
      deliverables: service.querySelector('ul')?.children.length,
      evidence: [...service.querySelectorAll('a[href^="/projects/"]')].map(link => link.pathname.slice('/projects/'.length)),
    }))`);
    assert(services.length === 6 && services.every(service => service.deliverables === 4 && service.evidence.length > 0), "Services are missing their offerings, deliverables, or case study evidence");
    assert(Object.keys(caseStudies).every(slug => services.some(service => service.evidence.includes(slug))), "Services should link to all seven documented projects");
    await check("[...document.querySelectorAll('a[href^=\"#\"]')].every(link => document.getElementById(link.hash.slice(1)))", "Invalid anchor target");
    await check("new Set([...document.querySelectorAll('[id]')].map(element => element.id)).size === document.querySelectorAll('[id]').length", "Duplicate IDs");
    await checkMetadata("/", "Vince Buladaco", true);
    await checkProjectIds(featuredIds);
    for (const slug of featuredIds) await checkProjectStatus(slug, `[data-project="${slug}"]`);
    await check("document.querySelectorAll('#projects a[href=\"/projects\"]').length === 1 && document.querySelector('#projects a[href=\"/projects\"]').textContent.includes('View all projects')", "Selected Work lacks a single catalog action");
    await checkLiveLinks();
    await check("document.querySelector('[data-project=aquacare] a').pathname === '/projects/aquacare' && document.querySelectorAll('[data-project=aquacare] a').length === 1", "AquaCare lacks its case study or has an unexpected live link");
    await check("document.querySelectorAll('#projects .featured-browser-bar').length === 2 && document.querySelectorAll('#projects .featured-project-tech').length === 3", "Featured project browser frames or technologies are missing");
    await check(`[...document.querySelectorAll('.featured-project')].every(row => {
      const main = row.querySelector('.featured-project-main');
      const details = row.querySelector('.featured-project-details');
      return main.querySelector('.featured-project-overview')?.textContent.trim().length > 0
        && main.querySelector('figcaption')?.textContent.trim().length > 0
        && JSON.stringify([...main.querySelectorAll('h4')].map(heading => heading.textContent)) === '["Problem statement","Project objective"]'
        && main.querySelector('.button-primary')?.pathname === '/projects/' + row.dataset.project
        && details.children.length === 3
        && JSON.stringify([...details.querySelectorAll('h4')].map(heading => heading.textContent)) === '["My role and contributions","Target users","Key features and functionalities","Technology stack","Project outcomes"]'
        && details.querySelectorAll('li').length >= 3;
    })`, "A featured project is missing its case study overview, details, or navigation");
    await check("document.querySelector('[data-project=institute-awards] .featured-project-tech').textContent.includes('Firebase Authentication')", "Institute Awards is missing its verified authentication technology");
    await media("prefers-reduced-motion", "no-preference");
    await evaluate(`(() => {
      const timeline = document.querySelector('#about ol');
      timeline.addEventListener('animationstart', event => {
        if (event.target.matches('li[data-about-reveal]')) event.target.dataset.qaAnimated = 'true';
      });
      timeline.scrollIntoView({ behavior: 'instant' });
    })()`);
    await waitFor("document.querySelectorAll('#about ol > [data-qa-animated=true]').length === 4", "About timeline did not reveal on scroll");
    await evaluate(`(() => {
      const brief = document.querySelector('[data-project=institute-awards] .featured-project-brief');
      brief.addEventListener('animationstart', event => {
        if (event.animationName === 'work-reveal') event.target.dataset.qaAnimated = 'true';
      });
      brief.scrollIntoView({ block: 'center', behavior: 'instant' });
    })()`);
    await waitFor("document.querySelectorAll('[data-project=institute-awards] .featured-project-brief [data-qa-animated=true]').length === 2", "Featured problem and objective did not reveal on scroll");
    await evaluate("window.scrollTo({ top: 0, behavior: 'instant' })");
    await check("!document.querySelector('#testimonials') && [...document.querySelectorAll('#certifications [data-credential-group]')].map(group => [...group.querySelectorAll('[data-credential-card]')].map(card => card.dataset.credentialCard).join(',')).join('|') === '11,3,10,6|5,4,9,7|8,2,1,12' && Number(document.querySelector('[data-credential-count]').textContent) === document.querySelectorAll('#certifications [data-credential-id]').length", "Credential gallery must display the verified certificates in their three approved groups and show the derived count");
    await check("document.getElementById('tech-heading').textContent === 'Technologies & Tools' && ['.desktop-navigation', '.mobile-navigation'].every(menu => document.querySelector(menu + ' a[href=\"#tech-stack\"]')?.textContent === 'Technologies')", "Technology section or navigation label is incorrect");
    const techGroups = await evaluate(`[...document.querySelectorAll('#tech-stack [data-tech-group]')].map(group => [
      group.dataset.techGroup, [...group.querySelectorAll('[data-technology]')].map(item => item.dataset.technology)
    ])`);
    assert(JSON.stringify(Object.fromEntries(techGroups)) === JSON.stringify({
      languages: ["TypeScript", "Java", "Python", "PHP"],
      frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
      backend: ["Node.js", "Express", "REST APIs"],
      database: ["Supabase", "MySQL", "PostgreSQL", "MongoDB", "Firebase"],
      tools: ["Git", "Docker", "AWS", "Linux", "Vercel", "GitHub", "Canva"],
      embedded: ["Arduino", "ESP32", "IoT Sensors"],
    }), "A technology is missing or assigned to the wrong category");
    await check("document.querySelectorAll('#tech-stack [data-technology] img').length === 23 && document.querySelectorAll('#tech-stack [data-technology] svg').length === 3 && document.querySelectorAll('#tech-projects a[href^=\"/projects/\"]').length === 7", "A technology mark or case study link is missing");
    await check("document.querySelector('#tech-stack header p').textContent === '26 technologies · 6 categories' && document.querySelector('#tech-category-tools').textContent === 'Development, Deployment & Design Tools' && document.querySelector('#tech-examples-heading').textContent === 'Applied in Projects' && !document.querySelector('#tech-stack button, #tech-stack [aria-pressed]')", "Technologies section should have a static project list and a derived inventory count");
    await check("(() => { const latest = document.querySelector('#journey [data-journey-sequence]'); return latest?.querySelector('h4').textContent === 'IT Instructor' && latest.textContent.includes('2026–Present'); })()", "Timeline is missing its current IT Instructor role");
    await check("[...document.querySelectorAll('#certifications [data-credential-card] img')].every(image => { const preview = image.getBoundingClientRect(); const frame = image.parentElement.getBoundingClientRect(); const ratio = Number(image.getAttribute('width')) / Number(image.getAttribute('height')); return Math.abs(preview.width / preview.height - ratio) < .02 && Math.abs(frame.width - preview.width) < 1 && Math.abs(frame.height - preview.height) < 1; })", "A certificate preview has added space or lost its original proportions");
    await evaluate("[...document.querySelectorAll('.featured-preview-image img')].forEach(image => { image.loading = 'eager'; })");

    const widths = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
    for (const theme of ["dark", "light"]) {
      await media("prefers-color-scheme", theme);
      await waitFor("document.documentElement.classList.contains('" + theme + "')", "System theme did not change");
      for (const width of widths) {
        await resize(width);
        await pause(75);
        await check("document.documentElement.scrollWidth <= innerWidth && document.body.scrollWidth <= innerWidth", "Horizontal overflow at " + width + " in " + theme);
        if (width >= 1440) {
          await check("document.querySelector('.featured-work-container').getBoundingClientRect().width === 1344", "Featured work desktop container width regressed");
        }
        await check(`[...document.querySelectorAll('.featured-project')].every((row, index) => {
          const main = row.querySelector('.featured-project-main').getBoundingClientRect();
          const media = row.querySelector('.featured-project-media').getBoundingClientRect();
          const copy = row.querySelector('.featured-project-copy').getBoundingClientRect();
          const details = row.querySelector('.featured-project-details').getBoundingClientRect();
          const groups = [...row.querySelectorAll('.featured-project-group')].map(group => group.getBoundingClientRect());
          const presentation = getComputedStyle(row);
          const textFits = [...row.querySelectorAll('.featured-project-copy p, .featured-project-details p')].every(p => p.scrollWidth <= p.clientWidth + 1 && p.scrollHeight <= p.clientHeight + 1);
          if (presentation.backgroundColor !== 'rgba(0, 0, 0, 0)' || presentation.borderRadius !== '0px' || presentation.borderInlineStartWidth !== '0px' || presentation.borderBlockStartWidth !== '1px') return false;
          if (!textFits || Math.abs(details.width - main.width) > 1 || details.top <= main.bottom) return false;
          if (${width} < 768) return media.bottom <= copy.top + 1 && groups[0].bottom <= groups[1].top + 1 && groups[1].bottom <= groups[2].top + 1;
          if (${width} < 960) {
            return media.bottom <= copy.top + 1 && groups[0].right <= groups[1].left + 1
              && groups[1].bottom <= groups[2].top + 1 && groups[2].left === groups[0].left && groups[2].right === groups[1].right;
          }
          const ordered = index === 1 ? copy.right <= media.left + 1 : media.right <= copy.left + 1;
          return ordered && Math.abs(media.width / (media.width + copy.width) - .53) < .01
            && groups.every((group, index) => Math.abs(group.top - groups[0].top) < 1 && (index === 0 || groups[index - 1].right <= group.left + 1));
        })`, "Featured project proportions, information band, or text fit at " + width + " in " + theme);
        await check(`(() => {
          const bounds = selector => document.querySelector(selector).getBoundingClientRect();
          const title = bounds('.hero-title');
          const bio = bounds('.hero-bio');
          const stage = bounds('.hero-portrait-stage');
          const portraitFrame = document.querySelector('.hero-portrait');
          const portrait = portraitFrame.getBoundingClientRect();
          const highlights = bounds('.hero-highlights');
          const image = bounds('.hero-portrait img');
          const frameStyle = getComputedStyle(portraitFrame);
          if (title.bottom > bio.top + 1 || portrait.width < 220 || Math.abs(image.width / image.height - .8) > .02) return false;
          if (image.height <= portrait.height || frameStyle.overflowY !== 'hidden' || !frameStyle.maskImage.startsWith('linear-gradient')) return false;
          if (${width} >= 1024) return bio.right <= stage.left + 1 && stage.right <= highlights.left + 1;
          if (${width} >= 768) return bio.right <= stage.left + 1 && Math.max(bio.bottom, stage.bottom) <= highlights.top + 1;
          return bio.bottom <= stage.top + 1 && stage.bottom <= highlights.top + 1 && bounds('.hero-actions').bottom <= innerHeight;
        })()`, "Hero reading order or portrait crop at " + width + " in " + theme);
        if ([320, 390, 768, 1440].includes(width)) {
          await waitFor("[...document.querySelectorAll('.hero-portrait img, .featured-preview-image img')].every(image => image.complete && image.naturalWidth > 0)", "Homepage imagery did not load");
          await screenshot("home-" + theme + "-" + width);
        }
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
    await evaluate("document.querySelector('.mobile-menu-trigger').click(); document.querySelector('.mobile-navigation a[href=\"#about\"]').click()");
    await waitFor("location.hash === '#about' && document.activeElement.id === 'about' && !document.querySelector('.mobile-navigation').open", "Mobile About navigation did not focus the About section");
    await check("document.querySelector('#about').getBoundingClientRect().top >= document.querySelector('.site-header').getBoundingClientRect().bottom", "Sticky header obscures the biography");
    await evaluate("document.querySelector('.mobile-menu-trigger').click()");
    await resize(844, 390);
    await check("document.querySelector('.mobile-navigation').open && document.documentElement.scrollWidth <= innerWidth", "Mobile menu does not fit landscape");
    await resize(1440);
    await waitFor("!document.querySelector('.mobile-navigation').open && document.activeElement.matches('.theme-toggle')", "Menu focus was lost crossing the desktop breakpoint");
    await evaluate("document.querySelector('.desktop-navigation a[href=\"#services\"]').click()");
    await waitFor("document.querySelector('.desktop-navigation a[href=\"#services\"]').getAttribute('aria-current') === 'location'", "Desktop active section did not follow navigation");
    await evaluate("document.querySelector('#services a[href=\"#contact\"]').focus()");
    await check("document.activeElement.matches('#services a[href=\"#contact\"]:focus-visible') && document.activeElement.textContent.includes('Discuss your project')", "Services contact action lacks its label or visible focus");
    await key("Enter", 13);
    await waitFor("location.hash === '#contact' && document.activeElement.id === 'contact'", "Services contact action did not focus Contact");
    await evaluate("document.querySelector('.desktop-navigation a[href=\"#about\"]').click()");
    await waitFor("location.hash === '#about' && document.querySelector('.desktop-navigation a[href=\"#about\"]').getAttribute('aria-current') === 'location'", "Desktop About navigation did not activate the About section");
    const aboutProjectEntry = "#about ol > li:nth-child(2)";
    await evaluate(`document.querySelector('${aboutProjectEntry} summary').focus()`);
    await check(`document.activeElement.matches('${aboutProjectEntry} summary:focus-visible')`, "About timeline has no visible keyboard focus");
    await key("Enter", 13);
    await check(`!document.querySelector('${aboutProjectEntry} details').open && document.querySelector('${aboutProjectEntry} a').getBoundingClientRect().height >= 44`, "About timeline did not collapse or hid the project links");
    await key("Enter", 13);
    await check(`document.querySelector('${aboutProjectEntry} details').open`, "About timeline did not reopen with the keyboard");
    await evaluate("document.querySelector('#about [data-credential-id]').focus()");
    await check("document.activeElement.matches('#about [data-credential-id]:focus-visible')", "Credential highlight has no visible keyboard focus");
    await key("Enter", 13);
    await waitFor("document.querySelector('#about .credential-dialog').open && document.activeElement.ariaLabel === 'Close certificate' && document.querySelector('#about .credential-dialog').getAttribute('aria-labelledby') === 'about-credential-dialog-title'", "Credential highlight did not open with a label and initial focus");
    await key("Escape", 27);
    await waitFor("!document.querySelector('#about .credential-dialog').open && document.activeElement.matches('#about [data-credential-id]')", "Credential highlight did not restore keyboard focus");
    await evaluate("location.hash = '#certifications'");
    await waitFor("document.querySelector('.desktop-navigation a[href=\"#certifications\"]').getAttribute('aria-current') === 'location'", "Deep link did not activate Credentials");

    await go("projects");
    await screenshot("work-desktop");
    await media("prefers-reduced-motion", "reduce");
    await check("['.hero-lighting', '.hero-portrait-stage'].every(selector => getComputedStyle(document.querySelector(selector), '::before').animationName === 'none') && [...document.querySelectorAll('.hero-title h1, .hero-portrait img, .hero-actions, .hero-highlights li')].every(element => getComputedStyle(element).animationName === 'none')", "Cinematic hero animates in reduced motion");
    await check("[...document.querySelectorAll('#projects [data-work-reveal]')].every(element => getComputedStyle(element).animationName === 'none')", "Featured project reveal ignores reduced motion");
    await check("[...document.querySelectorAll('#about [data-about-reveal]')].every(element => getComputedStyle(element).animationName === 'none')", "About reveal ignores reduced motion");
    await check("[...document.querySelectorAll('#services [data-services-reveal]')].every(element => getComputedStyle(element).animationName === 'none')", "Services reveal ignores reduced motion");
    await check("[...document.querySelectorAll('#tech-stack [data-tech-reveal]')].every(element => getComputedStyle(element).animationName === 'none')", "Technologies reveal ignores reduced motion");
    await evaluate("document.querySelector('#tech-projects a').focus()");
    await check("document.activeElement.matches('#tech-projects a:focus-visible')", "Applied in Projects links lack visible keyboard focus");
    await go("certifications");
    await evaluate("document.querySelector('#certifications [data-credential-id]').focus()");
    await key("Enter", 13);
    await check("document.querySelector('#certifications .credential-dialog').open && document.activeElement.ariaLabel === 'Close certificate' && document.querySelector('#certifications .credential-dialog').getAttribute('aria-labelledby') === 'credential-dialog-title'", "Certificate dialog did not open with correct focus and label");
    await waitFor("document.querySelector('#certifications .credential-dialog img').naturalWidth > 0", "Enlarged certificate did not load");
    await check("(() => { const image = document.querySelector('#certifications .credential-dialog img'); const bounds = image.getBoundingClientRect(); return Math.abs(bounds.width / bounds.height - image.naturalWidth / image.naturalHeight) < .02; })()", "Enlarged certificate lost its original proportions");
    await screenshot("certificate-desktop");
    await key("ArrowRight", 39);
    await waitFor("document.querySelector('#certifications [role=status]').textContent.includes('2 of 12') && document.querySelector('#credential-dialog-title').textContent.includes('On-the-Job Training')", "Certificate viewer arrow navigation did not advance");
    await key("ArrowLeft", 37);
    await waitFor("document.querySelector('#certifications [role=status]').textContent.includes('1 of 12')", "Certificate viewer arrow navigation did not go back");
    await check("document.querySelector('#certifications .credential-dialog-footer > a').href === document.querySelector('#certifications [data-credential-id]').href", "Full-size certificate image link is missing");
    await key("Escape", 27);
    await waitFor("!document.querySelector('#certifications .credential-dialog').open && document.activeElement.matches('#certifications [data-credential-id]')", "Certificate dialog did not restore focus");
    await evaluate("document.querySelector('#certifications [data-credential-id]').click();");
    await waitFor("document.querySelector('#certifications .credential-dialog').open", "Certificate did not reopen");
    await evaluate("document.querySelector('#certifications .credential-dialog button').click()");
    await waitFor("!document.querySelector('#certifications .credential-dialog').open", "Certificate close button failed");
    await resize(844, 390);
    await evaluate("document.querySelector('#certifications [data-credential-id=\"4\"]').focus()");
    await key("Enter", 13);
    await waitFor("document.querySelector('#certifications .credential-dialog[open] img')?.naturalWidth > 0", "Landscape certificate viewer did not open");
    await check("(() => { const dialog = document.querySelector('#certifications .credential-dialog'); return dialog.scrollHeight <= dialog.clientHeight + 1 && getComputedStyle(dialog).scrollbarWidth === 'none' && getComputedStyle(dialog.querySelector('img')).objectFit === 'contain'; })()", "Landscape viewer must contain the artwork and controls without a scrollbar");
    await resize(600, 240);
    await waitFor("(() => { const dialog = document.querySelector('#certifications .credential-dialog'); return dialog.scrollHeight > dialog.clientHeight && getComputedStyle(dialog).scrollbarWidth === 'none'; })()", "Very short viewport must retain scrolling without showing its scrollbar");
    await evaluate("document.querySelector('#certifications .credential-dialog-footer > a').focus()");
    await waitFor("document.querySelector('#certifications .credential-dialog').scrollTop > 0 && document.activeElement.matches('#certifications .credential-dialog-footer > a')", "Keyboard focus did not reveal the footer on a short viewport");
    await key("Escape", 27);
    await waitFor("!document.querySelector('#certifications .credential-dialog').open && document.activeElement.matches('#certifications [data-credential-id=\"4\"]')", "Short viewer did not restore focus");
    await evaluate("location.hash = '#credentials-research'");
    await waitFor("location.hash === '#credentials-research' && document.activeElement.id === 'credentials-research'", "Credential category fragment did not move focus to the heading");

    await resize(390, 844);
    await media("prefers-reduced-motion", "reduce");
    await go("journey");
    await check("[...document.querySelectorAll('#journey [data-journey-reveal], #journey [data-journey-marker]')].every(element => getComputedStyle(element).animationName === 'none')", "Timeline animates in reduced motion");
    await check("[...document.querySelectorAll('#journey h3')].map(year => year.textContent).join(',') === '2026,2025,2024,2022' && [...document.querySelectorAll('#journey [data-journey-sequence]')].at(-1).querySelector('time').dateTime === '2022-08'", "Journey groups or oldest milestone are out of order");
    await check("new Set([...document.querySelectorAll('#journey [data-credential-id]')].map(link => link.dataset.credentialId)).size === 12", "Journey is missing a credential");
    for (const slug of Object.keys(caseStudies)) {
      await check(`Boolean(document.querySelector('#journey a[href="/projects/${slug}"]'))`, `Journey link is missing for ${slug}`);
    }
    await evaluate("document.querySelector('#journey a[href=\"#journey-2025\"]').focus()");
    await key("Enter", 13);
    await waitFor("location.hash === '#journey-2025' && document.activeElement.id === 'journey-2025'", "Journey year navigation did not follow the fragment with focus");
    await evaluate("document.querySelector('#journey [data-credential-id=\"9\"]').focus()");
    await check("document.activeElement.matches('#journey [data-credential-id]:focus-visible')", "Journey credential has no visible keyboard focus");
    await key("Enter", 13);
    await waitFor("document.querySelector('#journey .credential-dialog').open && document.activeElement.ariaLabel === 'Close certificate'", "Journey certificate dialog did not open with initial focus");
    await waitFor("document.querySelector('#journey .credential-dialog img').naturalWidth > 0", "Journey certificate image did not load");
    await key("Escape", 27);
    await waitFor("!document.querySelector('#journey .credential-dialog').open && document.activeElement.matches('#journey [data-credential-id=\"9\"]')", "Journey certificate dialog did not restore focus");
    await go("contact");
    await screenshot("contact-phone");
    await check("[...document.querySelectorAll('.field')].every(field => field.labels.length === 1)", "Contact field missing a visible label");
    await check("[...document.querySelectorAll('#contact .field')].every(field => { const style = getComputedStyle(field); return Number.parseFloat(style.borderBottomWidth) === 1 && Number.parseFloat(style.borderTopWidth) === 0 && field.placeholder; }) && !document.querySelector('#contact .contact-form').classList.contains('card')", "Contact form must use standalone underlined fields with placeholder text");
    await check("[...document.querySelectorAll('#contact [aria-labelledby=contact-socials-heading] a')].map(link => link.ariaLabel).join(',') === 'LinkedIn,GitHub,WhatsApp,Facebook,Instagram' && [...document.querySelectorAll('#contact [aria-labelledby=contact-socials-heading] a')].every(link => link.target === '_blank' && link.relList.contains('noopener') && link.relList.contains('noreferrer'))", "Contact profiles are missing accessible labels, order, or secure link targets");
    await evaluate("document.querySelector('.contact-form button[type=submit]').click()");
    await waitFor("document.activeElement.id === 'contact-name' && document.querySelectorAll('.field[aria-invalid=true]').length === 4 && formQA.requests.length === 0", "Empty fields did not produce inline errors or focus the first field");
    await check("(() => { const style = getComputedStyle(document.activeElement); return style.outlineStyle === 'none' && style.borderBottomWidth === '1px' && style.boxShadow.startsWith(style.borderBottomColor) && style.boxShadow.includes('inset'); })()", "Focused invalid contact field must show its error underline without a rectangular outline");
    await evaluate("document.getElementById('contact-email').value = 'invalid-email'; document.getElementById('contact-name').value = '   '; document.querySelector('.contact-form button[type=submit]').click()");
    await check("document.getElementById('contact-email-error').textContent.includes('format') && formQA.requests.length === 0", "Invalid or whitespace-only data reached the contact endpoint");
    await evaluate("Object.entries({name:' QA Example ', email:'qa@example.test', subject:' Local mock ', message:'Test only'}).forEach(([name,value]) => { document.getElementById('contact-' + name).value = value; }); document.querySelector('.contact-form button[type=submit]').click(); document.querySelector('.contact-form button[type=submit]').click()");
    await check("document.querySelector('.form-status').dataset.state === 'pending' && formQA.requests.length === 1", "Submission lacks feedback or allowed a duplicate request");
    await waitFor("document.querySelector('.form-status').textContent.includes('couldn’t be sent') && document.getElementById('contact-name').value === ' QA Example '", "Failed submission did not retain form values");
    await evaluate("formQA.responseStatus = 200; formQA.succeed = 'false'; document.querySelector('.contact-form button[type=submit]').click()");
    await waitFor("formQA.requests.length === 2 && document.querySelector('.form-status').dataset.state === 'error' && document.getElementById('contact-name').value === ' QA Example '", "Unconfirmed submission was reported as successful");
    await evaluate("formQA.succeed = true; document.querySelector('.contact-form button[type=submit]').click()");
    await waitFor("document.querySelector('.form-status').dataset.state === 'success' && document.getElementById('contact-name').value === ''", "Successful submission did not clear the form");
    await check("formQA.requests.length === 3 && formQA.requests[2].name === 'QA Example' && formQA.requests[2].subject === 'Local mock'", "Submission payload was not trimmed");

    for (const id of ["top", "projects", "about", "tech-stack", "certifications"]) await go(id);
    await evaluate("[...document.images].forEach(image => { image.loading = 'eager'; })");
    await waitFor("[...document.images].every(image => image.complete && image.naturalWidth > 0)", "One or more portfolio images failed to load");

    await go("projects");
    await evaluate("document.querySelector('#projects a[href=\"/projects\"]').focus()");
    await check("document.activeElement.matches(':focus-visible')", "Catalog action lacks visible keyboard focus");
    await key("Enter", 13);
    await waitFor("location.pathname === '/projects' && document.querySelector('h1')?.textContent === 'All projects'", "Homepage catalog action did not navigate");
    await checkMetadata("/projects", "Projects", true);
    await checkProjectIds(catalogIds);
    await checkLiveLinks();
    for (const [slug, title] of Object.entries(caseStudies)) {
      await checkProjectStatus(slug, `[data-project="${slug}"]`);
      const pathname = "/projects/" + slug;
      await check("Boolean(document.querySelector('[data-project=" + slug + "] a[href=\"" + pathname + "\"]'))", "Case study link missing for " + title);
    }
    for (const [slug, image] of Object.entries(illustrativeCovers)) {
      await check("new URL(document.querySelector('[data-project=" + slug + "] img').src).searchParams.get('url') === " + JSON.stringify(image), "Incorrect catalog image for " + slug);
    }
    const routeWidths = [320, 390, 768, 1024, 1440];
    const checkRouteLayout = async (label) => {
      await evaluate("[...document.querySelectorAll('main img')].forEach(image => { image.loading = 'eager'; })");
      await waitFor("[...document.querySelectorAll('main img')].every(image => image.complete && image.naturalWidth > 0)", "A project image failed to load on " + label);
      for (const width of routeWidths) {
        await resize(width, width < 600 ? 844 : 900);
        await pause(100);
        await check("document.documentElement.scrollWidth <= innerWidth && document.body.scrollWidth <= innerWidth", "Horizontal overflow at " + width + " on " + label);
        if (label === "projects") {
          await check(`[...document.querySelectorAll('.work-card')].every(card => {
            const frame = card.querySelector('.work-card-media');
            const image = frame.querySelector('img');
            const bounds = frame.getBoundingClientRect();
            const imageBounds = image.getBoundingClientRect();
            return getComputedStyle(image).objectFit === 'cover' && Math.abs(bounds.width - imageBounds.width) < 1
              && Math.abs(bounds.height - imageBounds.height) < 1 && Math.abs(card.querySelector('.work-card-figure').clientWidth - bounds.width) < 1
              && (card.closest('[data-visibility=private]') || Math.abs(card.clientWidth - bounds.width) < 1);
          })`, "Catalog preview does not fill its frame at " + width);
        }
        await screenshot(label + "-" + width);
      }
    };
    await checkRouteLayout("projects");

    const orderedSlugs = Object.keys(caseStudies);
    for (const [index, slug] of orderedSlugs.entries()) {
      const title = caseStudies[slug];
      const pathname = "/projects/" + slug;
      await evaluate("document.querySelector('[data-project=" + slug + "] a[href=\"" + pathname + "\"]').click()");
      await waitFor("location.pathname === " + JSON.stringify(pathname) + " && document.querySelector('main h1')?.textContent === " + JSON.stringify(title), "Case study card failed for " + title);
      await visit(pathname);
      await send("Page.reload");
      await waitFor("document.readyState === 'complete' && document.querySelector('main h1')?.textContent === " + JSON.stringify(title), "Direct case study failed after reload for " + title);
      const illustrativeCover = illustrativeCovers[slug];
      await checkMetadata(pathname, title, !illustrativeCover);
      await checkProjectStatus(slug, ".case-page");
      await check("document.querySelector('.case-facts').textContent.includes('Target users') && JSON.stringify([...document.querySelectorAll('.report-body > section[id]')].map(section => section.id)) === " + JSON.stringify(JSON.stringify(reportSections)), "Report sections are missing or out of order for " + title);
      for (const nav of [".report-toc", ".report-toc-mobile nav"]) {
        await check("JSON.stringify([...document.querySelectorAll('" + nav + " .report-toc-links a')].map(link => link.hash.slice(1))) === " + JSON.stringify(JSON.stringify(reportSections)), "Report contents are incomplete for " + title);
      }
      await check("document.querySelectorAll('.report-toc .report-project-picker li').length === 7 && document.querySelector('.report-toc .report-project-picker a[aria-current=page]').pathname === location.pathname", "Project switcher is incomplete for " + title);
      await check("document.querySelectorAll('#technology-stack tbody tr').length > 0 && document.querySelectorAll('#technology-stack thead th[scope=col]').length === 2", "Technology table is missing for " + title);
      await check("document.querySelectorAll('.report-nodes li').length >= 3 && document.querySelectorAll('.report-related a').length === 2", "Architecture or related projects are missing for " + title);
      for (const [rel, neighbor] of [["prev", orderedSlugs[index - 1]], ["next", orderedSlugs[index + 1]]]) {
        const expected = neighbor ? JSON.stringify("/projects/" + neighbor) : "undefined";
        await check("document.querySelector('.report-pagination a[rel=" + rel + "]')?.pathname === " + expected, "Incorrect " + rel + " report for " + title);
      }
      await check("document.querySelector('.case-overview figcaption')?.textContent.trim().length > 0 && [...document.querySelectorAll('.case-figure img')].every(image => image.alt.trim().length > 0)", "A visual lacks a caption or alternative text for " + title);
      if (illustrativeCover) {
        await check("new URL(document.querySelector('.case-overview img').src).searchParams.get('url') === " + JSON.stringify(illustrativeCover), "Incorrect case study image for " + title);
        await check("document.querySelector('.case-overview figcaption').textContent.includes('Illustrative') && document.querySelector('.case-process figcaption').textContent.includes('Workflow illustration') && document.querySelectorAll('.report-workflow li').length === 3", "An illustrative visual or its caption is missing for " + title);
      }
      if (liveSites[slug]) {
        await check("document.querySelector('.case-header a[target=_blank]')?.href === " + JSON.stringify(liveSites[slug]) + " && document.querySelector('.case-facts').textContent.includes('My role') && Boolean(document.querySelector('#role-and-responsibilities p + p'))", "Live case study lacks the correct live link or contributions for " + title);
      }
      if (slug === "almiraprints") {
        const screenshot = await evaluate("document.querySelector('.case-process .report-lightbox a').href");
        assert((await fetch(screenshot)).headers.get("content-type")?.startsWith("image/"), "The full-size quote screenshot does not load");
      }
      await checkRouteLayout(slug);
      await check("getComputedStyle(document.querySelector('.report-navigator')).position === 'sticky' && getComputedStyle(document.querySelector('.report-mobile-nav')).display === 'none'", "Desktop contents are missing for " + title);
      await evaluate("document.querySelector('.case-overview .report-image-trigger').focus()");
      await key("Enter", 13);
      await waitFor("document.querySelector('.case-overview dialog').open && document.activeElement.getAttribute('aria-label') === 'Close image preview' && document.querySelector('.case-overview dialog img')?.naturalWidth > 0", "Image preview did not open with focus for " + title);
      if (slug === "aquacare") await screenshot("aquacare-lightbox");
      await key("Escape", 27);
      await waitFor("!document.querySelector('.case-overview dialog').open && !document.querySelector('.case-overview dialog img') && document.activeElement.matches('.case-overview .report-image-trigger')", "Image preview did not restore focus for " + title);
      await evaluate("document.querySelector('.report-toc a[href=\"#system-architecture\"]').focus()");
      await key("Enter", 13);
      await waitFor("location.hash === '#system-architecture' && document.activeElement.id === 'system-architecture'", "Keyboard report navigation failed for " + title);
      await waitFor("document.querySelector('.report-toc .report-toc-links a[aria-current=location]')?.hash === '#system-architecture' && Number(document.querySelector('.report-toc [role=progressbar]').getAttribute('aria-valuenow')) > 0", "Section highlight or reading progress failed for " + title);
      await check("document.querySelector('#system-architecture').getBoundingClientRect().top >= document.querySelector('.site-header').getBoundingClientRect().bottom", "Sticky header covers an architecture heading");
      await screenshot(slug + "-architecture-desktop");
      await evaluate("document.getElementById('testing-and-validation').scrollIntoView()");
      await waitFor("location.hash === '#system-architecture' && document.querySelector('.report-toc .report-toc-links a[aria-current=location]')?.hash === '#testing-and-validation'", "Active section did not follow ordinary scrolling for " + title);
      await evaluate("document.querySelector('.report-workflow li:nth-child(2) summary').focus()");
      await key("Enter", 13);
      await waitFor("document.querySelector('.report-workflow li:nth-child(2) details').open", "Workflow step could not be expanded for " + title);
      await key("Enter", 13);
      await waitFor("!document.querySelector('.report-workflow li:nth-child(2) details').open", "Workflow step could not be collapsed for " + title);
      if (slug === "aquacare" || slug === "almiraprints") {
        await evaluate("window.print = () => { window.printRequested = true; }; document.querySelector('.report-intro-actions button').focus()");
        await key("Enter", 13);
        await check("window.printRequested === true", "Print button did not call the browser print dialog");
        await send("Emulation.setEmulatedMedia", { media: "print" });
        await check("getComputedStyle(document.querySelector('.site-header')).display === 'none' && getComputedStyle(document.querySelector('.report-navigator')).display === 'none' && getComputedStyle(document.querySelector('.case-page')).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle(document.querySelector('.report-byline')).display !== 'none'", "Print layout exposes site chrome or omits the author");
        await check("[...document.querySelectorAll('.report-image-expand')].every(icon => getComputedStyle(icon).display === 'none')", "Print layout exposes an image control");
        await evaluate("window.dispatchEvent(new Event('beforeprint'))");
        await check("[...document.querySelectorAll('[data-print-expand]')].every(details => details.open)", "Print hides workflow details");
        await evaluate("window.dispatchEvent(new Event('afterprint'))");
        await check("!document.querySelector('.report-workflow li:nth-child(2) details').open", "Print did not restore workflow disclosure state");
        const { data } = await send("Page.printToPDF", { printBackground: false, preferCSSPageSize: true });
        const pdf = Buffer.from(data, "base64");
        assert(pdf.subarray(0, 5).toString() === "%PDF-", "Print output is not a PDF");
        writeFileSync(path.join(output, slug + ".pdf"), pdf);
        await send("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
      }
      if (slug === "facial-attendance") {
        await resize(390, 844);
        await evaluate("document.querySelector('.report-toc-mobile summary').focus()");
        await key("Enter", 13);
        await waitFor("document.querySelector('.report-toc-mobile').open", "Mobile report contents did not open on the keyboard");
        await evaluate("document.querySelector('.report-toc-mobile a[href=\"#testing-and-validation\"]').focus()");
        await key("Enter", 13);
        await waitFor("location.hash === '#testing-and-validation' && document.activeElement.id === 'testing-and-validation'", "Mobile report navigation could not jump to testing");
        await check("!document.querySelector('.report-toc-mobile').open && document.querySelector('#testing-and-validation').getBoundingClientRect().top >= document.querySelector('.report-navigator').getBoundingClientRect().bottom", "Mobile contents stayed open or obscured the target");
        await evaluate("document.querySelector('.report-mobile-top').focus()");
        await key("Enter", 13);
        await waitFor("location.hash === '#main-content' && window.scrollY === 0", "Mobile Back to top did not return to the page start");
        await resize(1440);
      }
      await check("document.querySelector('.back-link').textContent.includes('Back to all projects') && document.querySelector('.back-link').pathname === '/projects'", "Case study has no clear catalog link");
      await evaluate("document.querySelector('.back-link').click()");
      await waitFor("location.pathname === '/projects' && document.querySelector('h1')?.textContent === 'All projects'", "Back to all projects failed for " + title);
    }
    await visit("/projects/aquacare");
    await resize(1440);
    await evaluate("document.querySelector('.report-toc .report-project-picker summary').focus()");
    await key("Enter", 13);
    await waitFor("document.querySelector('.report-toc .report-project-picker').open", "Desktop project picker did not open");
    await evaluate("document.querySelector('.report-toc .report-project-picker a[href=\"/projects/coffee-pos\"]').focus()");
    await key("Enter", 13);
    await waitFor("location.pathname === '/projects/coffee-pos' && document.querySelector('.report-toc .report-project-picker a[aria-current=page]')?.pathname === location.pathname", "Project picker did not switch projects");
    await visit("/projects");
    await resize(390, 844);
    await waitFor("document.querySelector('.mobile-menu-trigger')?.getBoundingClientRect().width > 0", "Project catalog mobile navigation is hidden");
    await key("Tab", 9);
    await check("document.activeElement.matches('.site-skip-link:focus-visible')", "Project catalog skip link lacks visible focus");
    await key("Enter", 13);
    await check("document.activeElement.id === 'main-content'", "Project catalog skip link failed");
    await evaluate("document.querySelector('.mobile-menu-trigger').click(); document.querySelector('.mobile-navigation a[href=\"/#services\"]').click()");
    await waitFor("location.pathname === '/' && location.hash === '#services' && Boolean(document.getElementById('services')) && !document.querySelector('.mobile-navigation').open", "Cross-page mobile menu link did not reach Services");
    const sitemap = await (await fetch(new URL("/sitemap.xml", baseUrl))).text();
    for (const path of ["/", "/projects", ...orderedSlugs.map((slug) => "/projects/" + slug)]) {
      assert(sitemap.includes("<loc>" + new URL(path, siteUrl).href + "</loc>"), "Sitemap is missing " + path);
    }
    assert(!errors.length && !failedResponses.length, JSON.stringify({ errors, failedResponses }));
    console.log("Passed " + widths.length + " homepage widths in both themes, seven case studies at five widths, section tracking and progress, project switching, image lightboxes, workflow disclosure, keyboard and mobile navigation, print, project links, share metadata, and mocked contact submission.");
  } finally {
    socket.close();
    chrome.kill();
    console.error("Screenshots: " + output);
  }
}

main().catch((error) => { console.error(error); chrome.kill(); process.exitCode = 1; });

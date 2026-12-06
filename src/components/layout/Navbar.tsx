"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

const navigationLinks = [
  { label: "About", id: "about" },
  { label: "Work", id: "projects" },
  { label: "Services", id: "services" },
  { label: "Technologies", id: "tech-stack" },
  { label: "Journey", id: "journey" },
  { label: "Credentials", id: "certifications" },
];

export function Navbar({ name }: { name: string }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectRoute = pathname === "/projects" || pathname.startsWith("/projects/");
  const { setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const themeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const sections = document.querySelectorAll<HTMLElement>("main > section[id]:not(#top)");
    let observer: IntersectionObserver;
    const observeSections = () => {
      observer?.disconnect();
      const viewportHeight = window.innerHeight;
      const readingLine = Math.max(0, Math.min(viewportHeight - 2, header.offsetHeight + 24));
      observer = new IntersectionObserver((entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        setActiveSection(current?.target.id ?? "");
      }, { rootMargin: `${-readingLine}px 0px ${readingLine + 1 - viewportHeight}px 0px` });
      sections.forEach((section) => observer.observe(section));
    };

    const updateScrolled = () => setIsScrolled(window.scrollY > 16);
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeForDesktop = () => {
      if (desktop.matches && dialogRef.current?.open) {
        dialogRef.current.close();
        themeRef.current?.focus();
      }
    };

    updateScrolled();
    observeSections();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    window.addEventListener("resize", observeSections);
    desktop.addEventListener("change", closeForDesktop);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrolled);
      window.removeEventListener("resize", observeSections);
      desktop.removeEventListener("change", closeForDesktop);
    };
  }, [pathname]);

  const sectionHref = (id: string) => (isHome ? "#" : "/#") + id;
  const navigationItems = navigationLinks.map(({ label, id }) => (
    <li key={id}>
      {id === "projects" && isProjectRoute ? (
        <Link href="/projects" aria-current={pathname === "/projects" ? "page" : "location"}>All projects</Link>
      ) : (
        <a href={sectionHref(id)} aria-current={isHome && activeSection === id ? "location" : undefined}>{label}</a>
      )}
    </li>
  ));
  const contactAction = (
    <a className="button button-primary" href={sectionHref("contact")} aria-current={isHome && activeSection === "contact" ? "location" : undefined}>
      Let&apos;s talk <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  );

  return (
    <header className="site-header" data-scrolled={isScrolled} ref={headerRef}>
      <a href="#main-content" className="site-skip-link">Skip to main content</a>
      <div className="site-container header-inner">
        <a href={sectionHref("top")} className="site-wordmark">{name}</a>
        <nav className="desktop-navigation" aria-label="Primary navigation">
          <ul>{navigationItems}</ul>
        </nav>
        <div className="header-actions">
          <div className="desktop-contact">{contactAction}</div>
          <button ref={themeRef} type="button" className="icon-button theme-toggle" onClick={() => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}>
            <span className="sun sr-only">Switch to light theme</span>
            <span className="moon sr-only">Switch to dark theme</span>
            <Sun aria-hidden="true" className="sun" size={20} />
            <Moon aria-hidden="true" className="moon" size={20} />
          </button>
          <button type="button" className="icon-button mobile-menu-trigger" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-haspopup="dialog" aria-label="Open navigation menu" onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            dialogRef.current?.showModal();
            setMenuOpen(true);
          }}>
            <Menu aria-hidden="true" size={20} />
          </button>
        </div>
      </div>
      <dialog id="mobile-navigation" className="mobile-navigation" ref={dialogRef} aria-labelledby="mobile-navigation-title" onClose={() => setMenuOpen(false)}>
        <div className="mobile-navigation-head">
          <h2 id="mobile-navigation-title">Navigation</h2>
          <button type="button" className="icon-button" aria-label="Close navigation menu" onClick={() => dialogRef.current?.close()}>
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        <nav aria-label="Primary navigation" onClick={(event) => {
          if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey &&
            event.target instanceof Element && event.target.closest("a[href]")) {
            dialogRef.current?.close();
          }
        }}>
          <ul>{navigationItems}</ul>
          {contactAction}
        </nav>
      </dialog>
    </header>
  );
}

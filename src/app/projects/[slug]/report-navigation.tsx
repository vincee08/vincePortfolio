"use client";

import Link from "next/link";
import { ArrowUp, BookOpen, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type ReportNavigationGroup = {
  label: string;
  sections: { id: string; title: string }[];
};

type ProjectLink = { href: string; title: string };

function ProjectPicker({ projects, current }: { projects: ProjectLink[]; current: ProjectLink }) {
  return (
    <details className="report-project-picker">
      <summary>
        <span><small>Switch project</small><strong>{current.title}</strong></span>
        <ChevronDown aria-hidden="true" size={16} />
      </summary>
      <ul>
        {projects.map(({ href, title }) => (
          <li key={href}>
            <Link href={href} prefetch={false} aria-current={href === current.href ? "page" : undefined}>{title}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

function SectionGroups({ groups, active, onNavigate }: { groups: ReportNavigationGroup[]; active: string; onNavigate?: () => void }) {
  return (
    <div className="report-nav-groups">
      {groups.map(({ label, sections }) => (
        <details className="report-nav-group" key={label} open>
          <summary>{label}<ChevronDown aria-hidden="true" size={14} /></summary>
          <ol className="report-toc-links">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a href={"#" + id} onClick={onNavigate} aria-current={id === active ? "location" : undefined}>{title}</a>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </div>
  );
}

function ReadingProgress({ value }: { value: number }) {
  return (
    <div className="report-progress">
      <p aria-hidden="true">Reading progress <span>{value}%</span></p>
      <div className="report-progress-track" role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
        <span style={{ transform: `scaleX(${value / 100})` }} />
      </div>
    </div>
  );
}

export function ReportNavigation({ groups, projects, current }: { groups: ReportNavigationGroup[]; projects: ProjectLink[]; current: ProjectLink }) {
  const mobile = useRef<HTMLDetailsElement>(null);
  const navigator = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState({ active: groups[0].sections[0].id, progress: 0 });

  useEffect(() => {
    const report = document.getElementById("report-body");
    if (!report) return;

    const sections = [...report.querySelectorAll<HTMLElement>(":scope > section[id]")];
    const header = document.querySelector(".site-header");
    const intro = document.querySelector(".case-header");
    const desktop = window.matchMedia("(min-width: 64rem)");
    let frame = 0;
    let positions: number[] = [];
    let start = 0;
    let distance = 1;
    let readingOffset = 0;

    const update = () => {
      frame = 0;
      const line = window.scrollY + readingOffset;
      const activeIndex = positions.findLastIndex((top) => top <= line);
      const active = sections[Math.max(0, activeIndex)].id;
      const progress = Math.round(Math.min(1, Math.max(0, (line - start) / distance)) * 100);
      setReading((previous) => previous.active === active && previous.progress === progress ? previous : { active, progress });
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const measure = () => {
      const scroll = window.scrollY;
      const bounds = report.getBoundingClientRect();
      positions = sections.map((section) => scroll + section.getBoundingClientRect().top);
      start = scroll + bounds.top;
      readingOffset = (header?.getBoundingClientRect().height ?? 64) + (desktop.matches ? 36 : 94);
      distance = Math.max(1, bounds.height - window.innerHeight + readingOffset);
      schedule();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(report);
    if (intro) observer.observe(intro);
    if (navigator.current) observer.observe(navigator.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("hashchange", schedule);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [current.href]);

  useEffect(() => {
    const list = navigator.current?.querySelector<HTMLElement>(".report-toc .report-nav-groups");
    const link = list?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (!list?.clientHeight || !link?.closest("details")?.open) return;

    const viewport = list.getBoundingClientRect();
    const bounds = link.getBoundingClientRect();
    if (bounds.top < viewport.top) list.scrollTop -= viewport.top - bounds.top;
    if (bounds.bottom > viewport.bottom) list.scrollTop += bounds.bottom - viewport.bottom;
  }, [reading.active]);

  const closeMobile = () => {
    if (mobile.current) mobile.current.open = false;
  };

  return (
    <div className="report-navigator" ref={navigator}>
      <nav className="report-toc" aria-label="Documentation navigation">
        <ProjectPicker projects={projects} current={current} />
        <ReadingProgress value={reading.progress} />
        <SectionGroups groups={groups} active={reading.active} />
        <a className="report-sidebar-top" href="#main-content"><ArrowUp aria-hidden="true" size={16} /> Back to top</a>
      </nav>
      <div className="report-mobile-nav">
        <details className="report-toc-mobile" ref={mobile}>
          <summary>
            <BookOpen aria-hidden="true" size={17} />
            <span>Report contents</span>
            <span className="report-mobile-percent">{reading.progress}%</span>
            <ChevronDown aria-hidden="true" size={16} />
          </summary>
          <nav className="report-mobile-panel" aria-label="Documentation navigation">
            <ProjectPicker projects={projects} current={current} />
            <ReadingProgress value={reading.progress} />
            <SectionGroups groups={groups} active={reading.active} onNavigate={closeMobile} />
          </nav>
        </details>
        <a className="report-mobile-top icon-button" href="#main-content" onClick={closeMobile} aria-label="Back to top"><ArrowUp aria-hidden="true" size={18} /></a>
      </div>
    </div>
  );
}

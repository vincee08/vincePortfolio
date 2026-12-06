"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";

type FooterScrollLinkProps = Pick<ComponentPropsWithoutRef<"a">, "children" | "className"> & {
  href: "/#contact" | "#main-content";
};

export function FooterScrollLink({ href, className, children }: FooterScrollLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const { hash, pathname, search } = event.currentTarget;
    if (
      event.defaultPrevented || event.button !== 0 ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      pathname !== location.pathname || search !== location.search ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    if (location.hash !== hash) window.history.pushState(null, "", hash);
    target.focus({ preventScroll: true });

    if (hash === "#main-content") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return <a className={className} href={href} onClick={handleClick}>{children}</a>;
}

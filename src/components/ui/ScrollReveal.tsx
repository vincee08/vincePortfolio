"use client";

import { inView } from "framer-motion/dom";
import { useEffect, useRef, type ReactNode } from "react";

export function ScrollReveal({ scope, className, children }: {
  scope: "about" | "work" | "services" | "tech" | "journey" | "credentials" | "contact";
  className: string;
  children: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !("IntersectionObserver" in window)) return;

    const sequences = container.querySelectorAll(`[data-${scope}-sequence]`);
    return inView(sequences, (sequence) => {
      sequence.setAttribute(`data-${scope}-visible`, "");
    }, { margin: "0px 0px -48px 0px" });
  }, [scope]);

  return <div ref={containerRef} className={className}>{children}</div>;
}

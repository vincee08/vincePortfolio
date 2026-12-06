"use client";

import { scroll } from "framer-motion/dom";
import { useEffect, useRef } from "react";

export function HeroLighting() {
  const lightingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lighting = lightingRef.current;
    const hero = lighting?.closest(".hero");
    if (!lighting || !hero) return;

    const motionPreference = window.matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)");
    let stopScroll: (() => void) | undefined;

    const updateMotion = () => {
      stopScroll?.();
      lighting.style.removeProperty("--hero-light-shift");
      stopScroll = motionPreference.matches ? scroll((progress: number) => {
        lighting.style.setProperty("--hero-light-shift", progress * 14 + "px");
      }, { target: hero, offset: ["start start", "end start"] }) : undefined;
    };

    updateMotion();
    motionPreference.addEventListener("change", updateMotion);
    return () => {
      stopScroll?.();
      motionPreference.removeEventListener("change", updateMotion);
    };
  }, []);

  return <div ref={lightingRef} className="hero-lighting" aria-hidden="true" />;
}

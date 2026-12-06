"use client";

import { Printer } from "lucide-react";
import { useEffect } from "react";

export function PrintReport() {
  useEffect(() => {
    let collapsed: HTMLDetailsElement[] = [];
    const expand = () => {
      if (collapsed.length) return;
      collapsed = [...document.querySelectorAll<HTMLDetailsElement>(".case-page [data-print-expand]:not([open])")];
      collapsed.forEach((details) => { details.open = true; });
    };
    const restore = () => {
      collapsed.forEach((details) => { details.open = false; });
      collapsed = [];
    };
    window.addEventListener("beforeprint", expand);
    window.addEventListener("afterprint", restore);
    return () => {
      window.removeEventListener("beforeprint", expand);
      window.removeEventListener("afterprint", restore);
    };
  }, []);

  return (
    <button className="button" type="button" onClick={() => window.print()}>
      <Printer aria-hidden="true" size={16} /> Print or save as PDF
    </button>
  );
}

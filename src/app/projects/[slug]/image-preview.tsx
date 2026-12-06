"use client";

import Image from "next/image";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import type { CaseImage } from "@/data/projects";

export function ReportImagePreview({ image, title, children }: { image: CaseImage; title: string; children: ReactNode }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="report-image-trigger"
        type="button"
        aria-label={"Enlarge " + title}
        aria-haspopup="dialog"
        ref={trigger}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        {children}
        <span className="report-image-expand" aria-hidden="true"><Maximize2 size={17} /></span>
      </button>
      <dialog
        className="report-lightbox"
        aria-labelledby={id}
        ref={dialog}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="report-lightbox-toolbar">
          <h2 id={id}>{title}</h2>
          <button className="icon-button" type="button" aria-label="Close image preview" onClick={() => dialog.current?.close()}><X aria-hidden="true" size={20} /></button>
        </div>
        {open && <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 72rem) 1080px, 90vw" loading="eager" />}
        <p>{image.caption}</p>
        <a className="text-link" href={image.src} target="_blank" rel="noreferrer" aria-label="Open original image in a new tab">
          Open original image <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </dialog>
    </>
  );
}

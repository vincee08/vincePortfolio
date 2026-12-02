"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import type { portfolioData } from "@/data/portfolio";

type Credential = (typeof portfolioData.certifications)[number];

export function CredentialGallery({ certificates }: { certificates: Credential[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<Credential | null>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  const closeCertificate = () => {
    dialogRef.current?.close();
    setSelected(null);
    triggerRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="credential-grid">
        {certificates.map((credential) => (
          <article className="card credential-card" key={credential.id}>
            <div className="credential-image">
              <Image src={credential.image} alt="" fill sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 45vw, (max-width: 1375px) 25vw, 308px" />
            </div>
            <div className="credential-card-body">
              <p className="eyebrow">{credential.date}</p>
              <h3>{credential.title}</h3>
              <p>{credential.issuer}</p>
            </div>
            <button type="button" className="credential-trigger" aria-haspopup="dialog" aria-label={"View " + credential.title + " certificate"} onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setSelected(credential);
            }}>
              <span className="icon-button" aria-hidden="true"><Maximize2 size={17} /></span>
            </button>
          </article>
        ))}
      </div>
      <dialog ref={dialogRef} className="credential-dialog" aria-labelledby="credential-dialog-title" style={selected ? { "--certificate-ratio": selected.width / selected.height } as CSSProperties : undefined} onCancel={(event) => {
        event.preventDefault();
        closeCertificate();
      }} onClick={(event) => {
        const dialog = event.currentTarget;
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeCertificate();
      }}>
        <div className="credential-dialog-head">
          <h2 id="credential-dialog-title">{selected?.title}</h2>
          <button type="button" className="icon-button" aria-label="Close certificate" onClick={closeCertificate}>
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        {selected && (
          <Image className="credential-dialog-image" src={selected.image} alt={selected.title + " certificate issued by " + selected.issuer} width={selected.width} height={selected.height} loading="eager" sizes="(max-width: 1199px) 90vw, 68rem" />
        )}
      </dialog>
    </>
  );
}

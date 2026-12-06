"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

type Credential = { id: number; title: string; issuer: string; image: string; width: number; height: number };

export function CredentialViewer({ certificates, titleId, children, browse = false }: {
  certificates: readonly Credential[];
  titleId: string;
  children: ReactNode;
  browse?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<Credential | null>(null);
  const index = certificates.findIndex((certificate) => certificate.id === selected?.id);
  const canBrowse = browse && index >= 0 && certificates.length > 1;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  function openCertificate(event: MouseEvent<HTMLDivElement>) {
    if (event.button !== 0 || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const trigger = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-credential-id]") : null;
    if (!trigger || !event.currentTarget.contains(trigger)) return;
    const certificate = certificates.find(({ id }) => String(id) === trigger.dataset.credentialId);
    if (!certificate) return;

    event.preventDefault();
    triggerRef.current = trigger;
    setSelected(certificate);
  }

  function moveCertificate(direction: 1 | -1) {
    setSelected((current) => {
      if (!current) return current;
      const position = certificates.findIndex((certificate) => certificate.id === current.id);
      return certificates[(position + direction + certificates.length) % certificates.length];
    });
  }

  return (
    <div onClick={openCertificate}>
      {children}
      <dialog
        ref={dialogRef}
        className="credential-dialog"
        aria-labelledby={titleId}
        style={selected ? { "--certificate-ratio": selected.width / selected.height } as CSSProperties : undefined}
        onClose={() => {
          setSelected(null);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(event) => {
          if (!canBrowse || event.altKey || event.ctrlKey || event.metaKey || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          moveCertificate(event.key === "ArrowRight" ? 1 : -1);
        }}
        onClick={(event) => {
          const dialog = event.currentTarget;
          if (event.target !== dialog) return;
          const bounds = dialog.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
        }}
      >
        <div className="credential-dialog-head">
          <div>
            <h2 id={titleId}>{selected?.title}</h2>
            {selected && <p>{selected.issuer}</p>}
          </div>
          <button type="button" className="icon-button" aria-label="Close certificate" onClick={() => dialogRef.current?.close()}>
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        {selected && (
          <>
            <Image className="credential-dialog-image" src={selected.image} alt={selected.title + " certificate issued by " + selected.issuer} width={selected.width} height={selected.height} loading="eager" sizes="(max-width: 1199px) 90vw, 68rem" />
            <div className="credential-dialog-footer">
              {canBrowse && (
                <div className="credential-dialog-navigation" role="group" aria-label="Browse certificates">
                  <button type="button" className="icon-button" aria-label="Previous certificate" onClick={() => moveCertificate(-1)}><ArrowLeft aria-hidden="true" size={18} /></button>
                  <span role="status"><span className="sr-only">{selected.title}, certificate </span>{index + 1} of {certificates.length}</span>
                  <button type="button" className="icon-button" aria-label="Next certificate" onClick={() => moveCertificate(1)}><ArrowRight aria-hidden="true" size={18} /></button>
                </div>
              )}
              <a className="text-link" href={selected.image} target="_blank" rel="noreferrer" aria-label="Open full-size image in a new tab">
                Open full-size image <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { Certification } from "@/types";

export function CertificatePreviewModal({
  certification,
}: {
  certification: Certification;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => triggerRef.current?.focus();
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  if (!certification.certificateImage) return null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="project-action"
        onClick={() => dialogRef.current?.showModal()}
      >
        View Certificate
      </button>
      <dialog
        ref={dialogRef}
        className="certificate-preview-dialog"
        aria-label={`${certification.name} certificate preview`}
      >
        <div className="certificate-preview-toolbar">
          <h2>{certification.name}</h2>
          <button
            type="button"
            aria-label="Close certificate preview"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="certificate-preview-image">
          <Image
            src={certification.certificateImage}
            alt={`${certification.name} certificate`}
            fill
            sizes="(max-width: 800px) 100vw, 1000px"
            className="object-contain"
          />
        </div>
      </dialog>
    </>
  );
}

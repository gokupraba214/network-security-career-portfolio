"use client";

import { X } from "lucide-react";
import { useId, useRef, type ReactNode } from "react";
import Image from "next/image";

type EvidencePreviewProps = {
  src: string;
  title: string;
  kind: "image" | "pdf";
  children: ReactNode;
  className?: string;
  alt?: string;
  width?: number;
  height?: number;
};

export function EvidencePreview({
  src,
  title,
  kind,
  children,
  className,
  alt,
  width = 1832,
  height = 867,
}: EvidencePreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const closePreview = () => dialogRef.current?.close();

  return (
    <>
      <a
        aria-label={`Preview ${title}`}
        className={`evidence-preview-trigger${className ? ` ${className}` : ""}`}
        href={src}
        onClick={(event) => {
          if (dialogRef.current) {
            event.preventDefault();
            dialogRef.current.showModal();
          }
        }}
      >
        {children}
      </a>
      <dialog
        aria-labelledby={titleId}
        className="evidence-preview-dialog"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePreview();
          }
        }}
        ref={dialogRef}
      >
        <div className="evidence-preview-header">
          <h2 id={titleId}>{title}</h2>
          <button
            aria-label="Close preview"
            className="evidence-preview-close"
            onClick={closePreview}
            type="button"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {kind === "image" ? (
          <div className="evidence-preview-image-stage">
            <Image
              alt={alt ?? title}
              className="evidence-preview-image"
              height={height}
              src={src}
              width={width}
            />
          </div>
        ) : (
          <iframe
            className="evidence-preview-document"
            src={src}
            title={title}
          />
        )}
      </dialog>
    </>
  );
}

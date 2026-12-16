"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

function screenshotTitle(src: string) {
  const fileName = src.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "Screenshot";
  return fileName.replace(/[-_]+/g, " ");
}

export function ProjectGallery({
  projectName,
  screenshots,
  sourceDirectory,
}: {
  projectName: string;
  screenshots: string[];
  sourceDirectory: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [previewLoaded, setPreviewLoaded] = useState(false);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxIndex !== null && !dialog.open) dialog.showModal();
    if (lightboxIndex === null && dialog.open) dialog.close();
  }, [lightboxIndex]);

  const selectImage = (index: number) => {
    setSelectedIndex(index);
    setPreviewLoaded(false);
  };

  const moveLightbox = (direction: -1 | 1) => {
    if (lightboxIndex === null || screenshots.length < 2) return;
    setLightboxIndex((lightboxIndex + direction + screenshots.length) % screenshots.length);
    setLightboxLoaded(false);
  };

  if (screenshots.length === 0) {
    return (
      <div className="project-gallery-empty glass-panel">
        <p className="font-semibold">Screenshots not available yet</p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Add genuine project images to{" "}
          <code className="break-all">public/projects/{sourceDirectory}/</code>.
          The gallery will discover supported image files automatically.
        </p>
      </div>
    );
  }

  const selectedImage = screenshots[selectedIndex];
  const lightboxImage = lightboxIndex === null ? null : screenshots[lightboxIndex];

  return (
    <section className="project-gallery" aria-label={`${projectName} screenshots`}>
      <div className="project-gallery-preview">
        {!previewLoaded && <div className="project-image-skeleton" aria-hidden="true" />}
        <button
          type="button"
          className="project-gallery-open"
          onClick={() => {
            setLightboxLoaded(false);
            setLightboxIndex(selectedIndex);
          }}
          aria-label={`Open ${screenshotTitle(selectedImage)} screenshot in fullscreen`}
        >
          <Image
            src={selectedImage}
            alt={`${projectName}: ${screenshotTitle(selectedImage)}`}
            fill
            sizes="(max-width: 900px) 100vw, 900px"
            className={`object-contain transition-opacity ${previewLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setPreviewLoaded(true)}
          />
          <span className="project-gallery-expand">
            <Maximize2 size={16} aria-hidden="true" /> View fullscreen
          </span>
        </button>
      </div>

      <div className="project-gallery-thumbnails" role="group" aria-label="Choose screenshot">
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot}
            type="button"
            className={`project-gallery-thumbnail${selectedIndex === index ? " is-selected" : ""}`}
            aria-label={`Show screenshot ${index + 1}: ${screenshotTitle(screenshot)}`}
            aria-pressed={selectedIndex === index}
            onClick={() => selectImage(index)}
          >
            <Image
              src={screenshot}
              alt=""
              width={160}
              height={90}
              sizes="(max-width: 640px) 25vw, 160px"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
        <p className="sr-only" aria-live="polite">
          Screenshot {selectedIndex + 1} of {screenshots.length}:{" "}
          {screenshotTitle(selectedImage)}
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="project-gallery-dialog"
        aria-label={`${projectName} screenshot viewer`}
        tabIndex={-1}
        onClose={() => setLightboxIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            moveLightbox(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            moveLightbox(1);
          }
        }}
        onTouchStart={(event) => {
          touchStartX.current = event.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const endX = event.changedTouches[0]?.clientX;
          if (touchStartX.current === null || endX === undefined) return;
          const delta = endX - touchStartX.current;
          if (Math.abs(delta) > 48) moveLightbox(delta > 0 ? -1 : 1);
          touchStartX.current = null;
        }}
      >
        {lightboxImage && (
          <div className="project-gallery-lightbox">
            {!lightboxLoaded && <div className="project-image-skeleton" aria-hidden="true" />}
            <Image
              src={lightboxImage}
              alt={`${projectName}: ${screenshotTitle(lightboxImage)}`}
              fill
              sizes="100vw"
              className={`object-contain transition-opacity ${lightboxLoaded ? "opacity-100" : "opacity-0"}`}
              onLoad={() => setLightboxLoaded(true)}
              priority
            />
            <p className="project-gallery-counter">
              {lightboxIndex! + 1} / {screenshots.length} · {screenshotTitle(lightboxImage)}
            </p>
            <button
              type="button"
              className="project-gallery-close"
              aria-label="Close fullscreen screenshot"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={20} aria-hidden="true" />
            </button>
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  className="project-gallery-nav project-gallery-nav-previous"
                  aria-label="Previous screenshot"
                  onClick={() => moveLightbox(-1)}
                >
                  <ChevronLeft size={24} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="project-gallery-nav project-gallery-nav-next"
                  aria-label="Next screenshot"
                  onClick={() => moveLightbox(1)}
                >
                  <ChevronRight size={24} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}

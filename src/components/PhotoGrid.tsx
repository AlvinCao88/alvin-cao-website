"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import type { Photo } from "@/lib/content";

const buttonStyle = "rounded-full bg-black/60 p-3 text-white hover:bg-black";

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  const open = (next: number) => {
    setIndex(next);
    // The native dialog handles Escape, focus trapping and focus return.
    dialog.current?.showModal();
  };
  const move = (step: number) =>
    setIndex((value) => (value === null ? null : (value + step + photos.length) % photos.length));

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => open(i)}
            aria-label={`View ${photo.alt}`}
            className="relative aspect-square overflow-hidden rounded-xl border-2 border-border hover:border-accent"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-black/90"
      >
        {current && (
          <figure className="flex flex-col items-center gap-3">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="95vw"
              className="h-auto max-h-[80vh] w-auto max-w-[95vw] rounded-lg object-contain"
            />
            <figcaption className="flex items-center gap-4">
              {photos.length > 1 && (
                <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={buttonStyle}>
                  <FaChevronLeft />
                </button>
              )}
              <span>{current.caption ?? `${index! + 1} / ${photos.length}`}</span>
              {photos.length > 1 && (
                <button type="button" onClick={() => move(1)} aria-label="Next photo" className={buttonStyle}>
                  <FaChevronRight />
                </button>
              )}
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className={buttonStyle}>
                <FaTimes />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}

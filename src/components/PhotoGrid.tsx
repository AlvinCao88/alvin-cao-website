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
      {/* Justified rows: photos keep their shape and grow together to fill the width */}
      <div className="flex flex-wrap gap-3">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => open(i)}
            aria-label={`View ${photo.alt}`}
            style={{
              aspectRatio: `${photo.width} / ${photo.height}`,
              flexGrow: (photo.width / photo.height) * 10,
              flexBasis: (photo.width / photo.height) * 220,
              maxWidth: (photo.width / photo.height) * 560,
            }}
            className="relative overflow-hidden outline-accent hover:outline hover:outline-2"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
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
              className="h-auto max-h-[80vh] w-auto max-w-[95vw] object-contain"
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

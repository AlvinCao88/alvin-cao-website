"use client";
import { useRef, useState } from "react";
import { FaTimes } from "react-icons/fa";

const RESUME = "/resume.pdf";

/** Previews the resume over the page. Phones, and browsers that can't show PDFs inline, open the file. */
export default function ResumeButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href={RESUME}
        target="_blank"
        rel="noopener noreferrer"
        className="button"
        onClick={(event) => {
          const newTab = event.metaKey || event.ctrlKey || event.shiftKey;
          const canPreview = navigator.pdfViewerEnabled && window.matchMedia("(min-width: 768px)").matches;
          if (newTab || !canPreview) return;
          event.preventDefault();
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        View resume
      </a>

      <dialog
        ref={dialog}
        aria-label="Resume"
        onClose={() => setOpen(false)}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className="m-auto h-[92vh] max-h-none w-[min(920px,92vw)] max-w-none border border-accent bg-background p-0 text-text backdrop:bg-black/80"
      >
        {open && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-6 px-6 py-4">
              <p className="font-title text-2xl">Resume</p>
              <div className="flex items-center gap-6">
                <a href={RESUME} download="Alvin-Cao-Resume.pdf" className="link">
                  Download
                </a>
                <button
                  type="button"
                  aria-label="Close resume"
                  onClick={() => dialog.current?.close()}
                  className="p-1 text-xl hover:text-primary"
                >
                  <FaTimes aria-hidden />
                </button>
              </div>
            </div>
            <iframe src={`${RESUME}#toolbar=0&view=FitH`} title="Alvin Cao's resume" className="w-full flex-1 bg-white" />
          </div>
        )}
      </dialog>
    </>
  );
}

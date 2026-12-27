"use client";
import { useEffect, useState } from "react";

const TYPE_MS = 80;
const DELETE_MS = 40;
const HOLD_MS = 1800;

export default function TypingTitles({ titles }: { titles: string[] }) {
  const [state, setState] = useState({ index: 0, length: titles[0].length, deleting: false });
  const title = titles[state.index];

  useEffect(() => {
    const full = !state.deleting && state.length === title.length;
    const delay = full ? HOLD_MS : state.deleting ? DELETE_MS : TYPE_MS;

    const timer = setTimeout(() => {
      if (full) setState({ ...state, deleting: true });
      else if (!state.deleting) setState({ ...state, length: state.length + 1 });
      else if (state.length > 0) setState({ ...state, length: state.length - 1 });
      else setState({ index: (state.index + 1) % titles.length, length: 0, deleting: false });
    }, delay);

    return () => clearTimeout(timer);
  }, [state, title, titles.length]);

  return (
    <p className="font-title text-2xl text-accent md:text-4xl">
      {/* Screen readers, and anyone who prefers reduced motion, get the plain list. */}
      <span className="sr-only motion-reduce:not-sr-only">the {titles.join(", ")}</span>
      <span aria-hidden className="motion-reduce:hidden">
        the {title.slice(0, state.length)}
        <span className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.15em] animate-pulse bg-accent" />
      </span>
    </p>
  );
}

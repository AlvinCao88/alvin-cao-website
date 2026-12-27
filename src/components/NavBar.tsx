"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import ToggleMode from "./ToggleMode";

export type NavLink = { href: string; label: string };

export default function NavBar({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav aria-label="Main" className="sticky top-0 z-50 border-b bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" onClick={close} className="gradient-hover font-title text-2xl text-accent lg:text-4xl">
          &lt;Alvin/&gt;
        </Link>

        <div className="flex items-center gap-7">
          <div className="hidden items-center gap-7 md:flex lg:gap-9 lg:text-xl">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} className="hover:text-primary">
                {label}
              </Link>
            ))}
          </div>
          <ToggleMode />
          <button
            type="button"
            className="p-1 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="flex flex-col px-6 pb-4 md:hidden">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={close} className="border-t py-3 text-xl">
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

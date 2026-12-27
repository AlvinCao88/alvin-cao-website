"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import ToggleMode from "./ToggleMode";

export type NavLink = { href: string; label: string };

export default function NavBar({ links }: { links: NavLink[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solid = scrolled || mobileOpen;

  return (
    <nav
      aria-label="Main"
      className={`fixed left-1/2 top-4 z-50 w-11/12 -translate-x-1/2 rounded-3xl border-2 text-lg transition-colors duration-500 lg:w-3/4 ${
        solid ? "border-border bg-background shadow-md" : "border-transparent"
      }`}
    >
      <div className={`flex items-center px-6 py-3 ${solid ? "justify-between" : "justify-end"}`}>
        {solid && (
          <Link href="/" className="font-title text-xl text-primary">
            &lt;Alvin/&gt;
          </Link>
        )}

        <div className="hidden items-center gap-5 md:flex">
          {links.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <ToggleMode />
        </div>

        <button
          type="button"
          className="text-primary md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="flex flex-col items-start gap-3 px-6 pb-4 md:hidden">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
              {label}
            </Link>
          ))}
          <ToggleMode />
        </div>
      )}
    </nav>
  );
}

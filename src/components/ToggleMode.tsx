"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

// Both icons are rendered and CSS picks one, so there is no flash or
// hydration mismatch while the theme is being resolved.
export default function ToggleMode() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      className="rounded-full p-1 hover:text-primary"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </button>
  );
}

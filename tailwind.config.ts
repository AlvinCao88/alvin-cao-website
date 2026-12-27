import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        text: "var(--text)",
        muted: "var(--muted)",
        background: "var(--background)",
        panel: "var(--panel)",
        primary: "var(--primary)",
        accent: "var(--accent)",
        ember: "var(--ember)",
        border: "var(--border)",
      },
      fontFamily: {
        title: ["var(--font-title)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [animate],
};

export default config;

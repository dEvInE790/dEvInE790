import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#050505", 900: "#0a0a0a", 800: "#111111", 700: "#1a1a1a", 600: "#262626" },
        blood: { DEFAULT: "#ff2d8a", 400: "#ff5aa8", 500: "#ff2d8a", 600: "#d6006c", 700: "#85003f", 900: "#2a0014" },
        bone: "#f4efe9",
      },
      fontFamily: {
        graffiti: ["var(--font-graffiti)", "Impact", "sans-serif"],
        type: ["var(--font-type)", "Courier New", "monospace"],
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(255,45,138,.55), 0 0 64px rgba(255,45,138,.25)",
        "glow-sm": "0 0 12px rgba(255,45,138,.5)",
      },
      screens: { xs: "380px" },
    },
  },
  plugins: [],
} satisfies Config;

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: "#0f0f0f",
          panel: "#1a1a1a",
          border: "#2a2a2a",
          accent: "#3b82f6",
          "accent-hover": "#2563eb",
          muted: "#6b7280",
          text: "#e5e7eb",
          "text-dim": "#9ca3af",
          clip: {
            video: "#1d4ed8",
            audio: "#15803d",
            effect: "#7c3aed",
          },
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0C1521",
        "navy-2": "#131E2E",
        ivory: "#ECE6DA",
        "ivory-soft": "#93A1B5",
        teal: "#3DAFA6",
        "teal-bright": "#4FC8BD",
        terra: "#D2714F",
        "terra-soft": "#E0926F",
      },
      fontFamily: {
        display: ["var(--font-serif)", "Georgia", "serif"],
        body: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;

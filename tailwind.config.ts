import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          0: "#0a0b0f",
          1: "#0f1117",
          2: "#121522",
          3: "#171a2b"
        },
        border: "#222",
        indigoGlow: "#5b5cff"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(91,92,255,0.35), 0 0 24px rgba(91,92,255,0.18)"
      }
    }
  },
  plugins: []
} satisfies Config;


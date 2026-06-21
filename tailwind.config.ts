import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#080B12",
        card: "#101826",
        panel: "#0C111B",
        border: "#243246",
        text: "#EAF1FF",
        muted: "#94A3B8",
        primary: "#00D4FF",
        success: "#00FF99",
        warning: "#FFC857",
        danger: "#FF5D73"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.04), 0 20px 80px rgba(0, 212, 255, 0.18)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top, rgba(0,212,255,0.18), transparent 30%), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)"
      },
      backgroundSize: {
        grid: "auto, 24px 24px, 24px 24px"
      }
    }
  },
  plugins: []
} satisfies Config;

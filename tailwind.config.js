/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        portfolio: {
          page: "#070b16",
          section: "#0c1224",
          muted: "#c4b8a8",
          border: "#3a1520",
        },
        spidey: {
          red: "#e11d2e",
          "red-dark": "#9b0d1a",
          blue: "#1e4db7",
          navy: "#0a1020",
          ink: "#05070f",
          cream: "#f6ead7",
          gold: "#f5d76e",
          web: "#0a0a0a",
        },
      },
      backgroundImage: {
        "hero-studio":
          "radial-gradient(ellipse 90% 80% at 50% 22%, #1a2450 0%, #0c1224 42%, #070b16 100%)",
        "spidey-city":
          "linear-gradient(180deg, rgba(7,11,22,0.2) 0%, rgba(7,11,22,0.75) 55%, #070b16 100%), url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1920&q=80')",
        "spidey-halftone":
          "radial-gradient(circle, rgba(225,29,46,0.22) 1.2px, transparent 1.4px)",
      },
      fontFamily: {
        sans: ["Rubik", "system-ui", "sans-serif"],
        display: ["Bangers", "cursive"],
      },
      keyframes: {
        "pop-in": {
          "0%": { transform: "scale(0.6) translate(20%, 20%)", opacity: "0" },
          "60%": { transform: "scale(1.05) translate(0, 0)", opacity: "1" },
          "80%": { transform: "scale(0.98) translate(0, 0)" },
          "100%": { transform: "scale(1) translate(0, 0)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "shutter-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        "text-reveal": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "hero-drift-1": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(28px, -18px) scale(1.06)" },
        },
        "hero-drift-2": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-32px, 22px) scale(1.04)" },
        },
        "hero-drift-3": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(20px, -24px) scale(1.05)" },
        },
        "hero-shimmer": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
        "hero-gradient-shift": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" },
        },
        "hero-drift-4": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-18px, 16px) scale(1.08)" },
        },
        "hero-sweep": {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
        "hero-grid-drift": {
          "0%": { backgroundPosition: "0 0, 0 0" },
          "100%": { backgroundPosition: "52px 52px, 52px 52px" },
        },
        "hero-particle": {
          "0%, 100%": { transform: "translate(0, 0)", opacity: "0.25" },
          "25%": { transform: "translate(12px, -18px)", opacity: "0.55" },
          "50%": { transform: "translate(-8px, -28px)", opacity: "0.35" },
          "75%": { transform: "translate(-14px, -10px)", opacity: "0.5" },
        },
        "spider-bob": {
          "0%, 100%": { transform: "translateY(0) rotate(-1deg)" },
          "50%": { transform: "translateY(-14px) rotate(1.5deg)" },
        },
        "web-swing": {
          "0%": { transform: "rotate(-18deg)" },
          "50%": { transform: "rotate(16deg)" },
          "100%": { transform: "rotate(-18deg)" },
        },
        "web-pulse": {
          "0%, 100%": { opacity: "0.25", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(1.04)" },
        },
        "city-twinkle": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
        thwip: {
          "0%": { transform: "scaleX(0)", opacity: "0" },
          "40%": { transform: "scaleX(1)", opacity: "1" },
          "100%": { transform: "scaleX(1)", opacity: "0.35" },
        },
        "comic-shake": {
          "0%, 100%": { transform: "rotate(-6deg)" },
          "50%": { transform: "rotate(6deg)" },
        },
        crawl: {
          "0%": { offsetDistance: "0%" },
          "100%": { offsetDistance: "100%" },
        },
      },
      animation: {
        "pop-in": "pop-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        float: "float 3s ease-in-out infinite",
        "shutter-blink": "shutter-blink 2s ease-in-out infinite",
        "text-reveal": "text-reveal 0.4s ease-out forwards",
        "text-reveal-delay": "text-reveal 0.4s ease-out 0.2s forwards",
        "hero-drift-1": "hero-drift-1 22s ease-in-out infinite",
        "hero-drift-2": "hero-drift-2 26s ease-in-out infinite",
        "hero-drift-3": "hero-drift-3 24s ease-in-out infinite",
        "hero-drift-4": "hero-drift-4 20s ease-in-out infinite",
        "hero-shimmer": "hero-shimmer 14s ease-in-out infinite",
        "hero-gradient-shift": "hero-gradient-shift 16s ease-in-out infinite",
        "hero-sweep": "hero-sweep 10s ease-in-out infinite",
        "hero-grid-drift": "hero-grid-drift 28s linear infinite",
        "hero-particle": "hero-particle 18s ease-in-out infinite",
        "spider-bob": "spider-bob 4.5s ease-in-out infinite",
        "web-swing": "web-swing 3.8s ease-in-out infinite",
        "web-pulse": "web-pulse 6s ease-in-out infinite",
        "city-twinkle": "city-twinkle 2.4s ease-in-out infinite",
        thwip: "thwip 1.2s ease-out forwards",
        "comic-shake": "comic-shake 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

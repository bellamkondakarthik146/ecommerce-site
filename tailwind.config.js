/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0D0D0D",
        "obsidian-800": "#1A1A1A",
        "obsidian-700": "#242424",
        "obsidian-600": "#2E2E2E",
        ivory: "#F5F0E8",
        "ivory-dark": "#EDE7D8",
        gold: "#C9A84C",
        "gold-light": "#E2C677",
        "gold-dark": "#A8833A",
        slate: "#8A8A8A",
        "slate-light": "#B0B0B0",
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.5s ease forwards",
        "slide-down": "slideDown 0.3s ease forwards",
        shimmer: "shimmer 1.8s infinite linear",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(24px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        slideDown: { from: { opacity: 0, transform: "translateY(-10px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        shimmer: { "0%": { backgroundPosition: "-468px 0" }, "100%": { backgroundPosition: "468px 0" } },
      },
    },
  },
  plugins: [],
};

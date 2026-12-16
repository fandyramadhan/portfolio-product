/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hero: "#010102",
        accent: "#FFA705",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        belanosima: ["var(--font-belanosima)", "sans-serif"],
        dancing: ["var(--font-dancing)", "cursive"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-60px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(60px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-up": {
          "0%": { opacity: "0", transform: "translateY(60px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-down": {
          "0%": { opacity: "0", transform: "translateY(-40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "slide-in-left": "slide-in-left 0.9s cubic-bezier(0.22,1,0.36,1) both",
        "slide-in-right": "slide-in-right 0.9s cubic-bezier(0.22,1,0.36,1) both",
        "slide-in-up": "slide-in-up 0.9s cubic-bezier(0.22,1,0.36,1) both",
        "slide-in-down": "slide-in-down 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 1.2s ease both",
      },
    },
  },
  plugins: [],
};

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b0b0c", // near-black, base text / dark surfaces
        paper: "#fbfaf8", // warm off-white background
        cream: "#f3f1ec", // secondary panel background
        glam: {
          50: "#fdecec",
          100: "#fad0d2",
          200: "#f3a1a5",
          300: "#e96f76",
          400: "#dd3c47",
          500: "#c8102e", // primary red — the "swipe"
          600: "#a10c25",
          700: "#7c0a1e",
          800: "#570716",
          900: "#33050e",
        },
        stone: {
          50: "#f7f6f4",
          100: "#eeece8",
          200: "#dcd9d2",
          300: "#b8b3a8",
          400: "#8f887b",
          500: "#6b6459",
          600: "#4d473f",
          700: "#332f2a",
          800: "#211e1b",
          900: "#15130f",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.22em",
      },
      boxShadow: {
        panel: "0 20px 60px -20px rgba(11,11,12,0.25)",
      },
      keyframes: {
        swipe: {
          "0%": { transform: "scaleX(0)", transformOrigin: "left" },
          "100%": { transform: "scaleX(1)", transformOrigin: "left" },
        },
        slideIn: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        swipe: "swipe 0.7s cubic-bezier(0.65,0,0.35,1) forwards",
        slideIn: "slideIn 0.35s ease-out forwards",
        fadeUp: "fadeUp 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;

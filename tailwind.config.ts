import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          navy: "#0f172a",
          blue: "#1e3a8a",
          DEFAULT: "#1e3a8a",
        },
        secondary: {
          soft: "#bfdbfe",
          gray: "#f1f5f9",
          offwhite: "#f8fafc",
          DEFAULT: "#f1f5f9",
        },
        accent: {
          red: "#dc2626",
          gold: "#d4af37",
        },
        portal: {
          "navy-deep": "var(--ukpbj-navy-deep)",
          "navy-from": "var(--ukpbj-navy-from)",
          "navy-via": "var(--ukpbj-navy-via)",
          "navy-to": "var(--ukpbj-navy-to)",
          gold: "var(--ukpbj-gold)",
          "gold-bright": "var(--ukpbj-gold-bright)",
          "gold-soft": "var(--ukpbj-gold-soft)",
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex)", "sans-serif"],
        heading: ["var(--font-manrope)", "sans-serif"],
        jakarta: ["var(--font-manrope)", "sans-serif"],
      },
      container: {
        center: true,
        padding: "1rem",
        screens: {
          "2xl": "1280px",
        },
      },
      animation: {
        marquee: "marquee 25s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(100vw)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

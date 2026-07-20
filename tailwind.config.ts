import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        marigold: {
          DEFAULT: "#FF9A00",
          light: "#FFB74D",
          deep: "#F57C00",
        },
        gold: {
          DEFAULT: "#C9A24B",
          light: "#E6C976",
          deep: "#A9812E",
        },
        maroon: {
          DEFAULT: "#7A1F2B",
          light: "#9E2A3C",
          deep: "#5A121C",
        },
        jasmine: "#FFF8EE",
        cream: "#FDF3E3",
        leaf: "#2E7D4F",
        ink: "#3A2A1E",
      },
      fontFamily: {
        script: ["var(--font-script)", "cursive"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        telugu: ["var(--font-telugu)", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(122, 31, 43, 0.18)",
        gold: "0 10px 40px -8px rgba(201, 162, 75, 0.55)",
        soft: "0 20px 60px -20px rgba(58, 42, 30, 0.35)",
      },
      backgroundImage: {
        "gold-foil":
          "linear-gradient(135deg, #A9812E 0%, #E6C976 25%, #FFF3D6 45%, #C9A24B 60%, #A9812E 100%)",
        "maroon-veil":
          "radial-gradient(120% 120% at 50% 0%, rgba(122,31,43,0.06) 0%, rgba(122,31,43,0) 60%)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "floaty-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(3deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.4)", opacity: "0" },
          "100%": { opacity: "0" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        "floaty-slow": "floaty-slow 9s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        "spin-slow": "spin-slow 60s linear infinite",
        "spin-slower": "spin-slow 120s linear infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.4,0,0.2,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;

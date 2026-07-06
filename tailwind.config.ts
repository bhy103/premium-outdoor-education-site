import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: { 50: "#eef5ef", 100: "#d9e8db", 300: "#8eb599", 500: "#2f6b4f", 700: "#1f4a39", 900: "#142f27" },
        earth: { 50: "#fbf8f1", 100: "#f2eadb", 200: "#e2d3ba", 500: "#a77f52", 700: "#745435" },
        gold: "#c6a35a",
        ink: "#18231f"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      boxShadow: { soft: "0 24px 80px rgba(20, 47, 39, 0.12)" }
    }
  },
  plugins: []
};

export default config;

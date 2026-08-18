import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#08090D",
          900: "#0B0E14",
          850: "#0F1219",
          800: "#12161F",
          700: "#181D29",
          600: "#232937",
          500: "#323A4B",
        },
        mist: {
          100: "#F4F5F8",
          200: "#E8EAF0",
          300: "#C7CBDA",
          400: "#8B92A8",
          500: "#666E85",
        },
        brand: {
          DEFAULT: "#6C5CE7",
          50: "#F1EEFE",
          100: "#E4DEFD",
          300: "#B5A8F7",
          500: "#6C5CE7",
          600: "#5A4BD1",
          700: "#4838A8",
        },
        signal: {
          teal: "#00D9C0",
          coral: "#FF6B6B",
          amber: "#FFB454",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35)",
        "glow-brand": "0 0 24px rgba(108,92,231,0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        "pulse-orb": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.9" },
          "50%": { transform: "scale(1.08)", opacity: "1" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "typing-dot": {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "30%": { transform: "translateY(-4px)", opacity: "1" },
        },
      },
      animation: {
        "pulse-orb": "pulse-orb 3s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.25s ease-out",
        "typing-dot": "typing-dot 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

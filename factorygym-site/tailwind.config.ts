import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        steel: {
          900: "var(--steel-900)",
          800: "var(--steel-800)",
          700: "var(--steel-700)",
          400: "var(--steel-400)",
        },
        concrete: "var(--concrete)",
        red: {
          DEFAULT: "var(--red)",
          hover: "var(--red-hover)",
        },
        brandyellow: "var(--brand-yellow)",
      },
      fontFamily: {
        display: ["var(--font-anton)", "Impact", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["clamp(3rem, 9vw, 8.5rem)", { lineHeight: "0.9", letterSpacing: "0.01em" }],
        h2: ["clamp(2.25rem, 5vw, 4.5rem)", { lineHeight: "0.95", letterSpacing: "0.01em" }],
      },
      maxWidth: {
        content: "1280px",
        prose: "720px",
      },
      boxShadow: {
        "red-glow": "0 0 40px 0 var(--red-glow)",
      },
      transitionTimingFunction: {
        power: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

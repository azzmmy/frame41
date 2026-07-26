import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#090909",
        card: "#151515",
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F1D77A",
          dark: "#B8860B",
        },
        muted: "#BDBDBD",
        border: "rgba(212, 175, 55, 0.18)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #F1D77A 0%, #D4AF37 45%, #B8860B 100%)",
        "gold-gradient-soft": "linear-gradient(135deg, rgba(212,175,55,0.14) 0%, rgba(184,134,11,0.05) 100%)",
        "radial-glow": "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.16), transparent 60%)",
      },
      boxShadow: {
        gold: "0 8px 30px -8px rgba(212, 175, 55, 0.45)",
        "gold-lg": "0 20px 60px -15px rgba(212, 175, 55, 0.35)",
        card: "0 10px 40px -12px rgba(0, 0, 0, 0.6)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;

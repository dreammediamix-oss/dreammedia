const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px"
      }
    },
    extend: {
      colors: {
        background: "#0B0B0B",
        surface: "#141414",
        foreground: "#FFFFFF",
        muted: "#A0A0A0",
        gold: "#D4AF37",
        card: "rgba(255,255,255,0.04)",
        border: "rgba(255,255,255,0.12)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
        serif: ["var(--font-playfair)", ...defaultTheme.fontFamily.serif]
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(212,175,55,0.20), transparent 35%), linear-gradient(180deg, rgba(11,11,11,0.1), rgba(11,11,11,0.95))",
        "gold-grid":
          "linear-gradient(rgba(212,175,55,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.08) 1px, transparent 1px)"
      },
      boxShadow: {
        glow: "0 20px 80px rgba(212,175,55,0.15)"
      },
      animation: {
        "slow-pan": "slow-pan 20s ease-in-out infinite alternate",
        shimmer: "shimmer 2.8s linear infinite"
      },
      keyframes: {
        "slow-pan": {
          "0%": { transform: "scale(1) translateY(0px)" },
          "100%": { transform: "scale(1.08) translateY(-18px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

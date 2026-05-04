import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070A0F",
          900: "#0B1018",
          800: "#121826",
          700: "#1A2333",
          600: "#243047",
        },
        slate: {
          50: "#F4F6FA",
          100: "#E5E9F1",
          200: "#C9D1DE",
          300: "#9BA6B8",
          400: "#6E7A8E",
          500: "#4D586B",
        },
        steel: {
          DEFAULT: "#7B90AE",
          light: "#A7BAD2",
          dark: "#3A4A66",
        },
        navy: {
          DEFAULT: "#0F1A2E",
          deep: "#0A1322",
        },
        platinum: "#D8DEE6",
        bone: "#F2EFE9",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.25em",
        ultra: "0.4em",
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.0", letterSpacing: "-0.02em" }],
        "display": ["clamp(2rem, 4.5vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        "eyebrow": ["0.75rem", { lineHeight: "1", letterSpacing: "0.4em" }],
      },
      boxShadow: {
        glow: "0 0 60px rgba(167, 186, 210, 0.15)",
        elev: "0 30px 80px -20px rgba(0,0,0,0.7)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, transparent 0%, rgba(7,10,15,0.85) 60%, rgba(7,10,15,1) 100%)",
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      animation: {
        "fade-up": "fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fadeIn 1.2s ease-out both",
        "shimmer": "shimmer 2.4s linear infinite",
        "ken-burns": "kenBurns 18s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        kenBurns: {
          "0%": { transform: "scale(1) translate(0,0)" },
          "100%": { transform: "scale(1.08) translate(-1%, -1%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

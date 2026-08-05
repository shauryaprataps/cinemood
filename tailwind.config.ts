import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
      },
      colors: {
        background: "#09090B",
        surface: "#141418",
        card: "#1B1B20",
        primary: "#F5C76B",
        secondary: "#A5A5A5",
        border: "rgba(255,255,255,0.08)",
      },
      borderRadius: {
        brand: "20px",
      },
      boxShadow: {
        glow: "0 0 80px rgba(245, 199, 107, 0.18)",
        card: "0 24px 80px rgba(0, 0, 0, 0.32)",
      },
      backgroundImage: {
        "radial-gold": "radial-gradient(circle at center, rgba(245,199,107,0.22), transparent 58%)",
      },
    },
  },
  plugins: [],
};

export default config;

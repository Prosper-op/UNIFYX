import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0A0608", 900: "#0A0608", 850: "#120A0D", 800: "#1A1014", 700: "#26181E" },
        brand: { DEFAULT: "#B8405F", dark: "#8A2A45", light: "#E0607A" },
        cyanx: "#E0607A",
        muted: "#B8A8AD",
        line: "rgba(224,96,122,0.16)",
        panel: "#140B0F",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 50px -20px rgba(0,0,0,0.55)",
        glow: "0 0 0 1px rgba(224,96,122,0.22), 0 24px 60px -24px rgba(184,64,95,0.5)",
      },
    },
  },
  plugins: [],
};
export default config;

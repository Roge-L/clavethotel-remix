import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/{**,.client,.server}/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        fadeInOneSecond: "fadeIn 1s ease-in",
        fadeInOneAndAHalfSecond: "fadeIn 1.5s ease-in",
      },
      backdropBrightness: {
        65: "0.65",
      },
      // The painted-sign theme.
      colors: {
        barn: { DEFAULT: "#b3271e", dark: "#8f1d16" },
        wheat: { DEFAULT: "#f4bd3a", pale: "#fdf6e7" },
        prairie: { DEFAULT: "#1d4f91", dark: "#163d70" },
        timber: { DEFAULT: "#2e1a0f", soft: "#5d4432" },
      },
      backgroundImage: {
        wood: "url('/theme/wood.webp')",
      },
      fontFamily: {
        sans: [
          '"Libre Franklin"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
        display: [
          "Bevan",
          '"PingFang SC"',
          '"Microsoft YaHei"',
          '"Noto Sans SC"',
          "serif",
        ],
        script: ["Yellowtail", "cursive"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;

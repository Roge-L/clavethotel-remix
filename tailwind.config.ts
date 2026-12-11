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
      // A quiet prairie palette.
      colors: {
        barn: { DEFAULT: "#8c2f26", dark: "#74261f" },
        wheat: { DEFAULT: "#d9b878", pale: "#faf6ee" },
        prairie: { DEFAULT: "#2f4a63", dark: "#253b50" },
        timber: { DEFAULT: "#2b211a", soft: "#6b5d50" },
      },
      backgroundImage: {
        // The dark wash keeps the grain in the background.
        wood: "linear-gradient(rgb(38 28 22 / 0.72), rgb(38 28 22 / 0.72)), url('/theme/wood.webp')",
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
          "Fraunces",
          '"PingFang SC"',
          '"Microsoft YaHei"',
          '"Noto Sans SC"',
          "serif",
        ],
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

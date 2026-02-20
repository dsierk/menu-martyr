import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0a0a0a",
          surface: "#141414",
          card: "#1c1c1c",
          border: "#2a2a2a",
          muted: "#666666",
          body: "#b0b0b0",
          white: "#f0f0f0",
          red: "#c0392b",
          "red-dark": "#922b21",
          amber: "#e67e22",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
export default config;

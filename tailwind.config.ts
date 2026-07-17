import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#202124",
        paper: "#fbfaf6",
        moss: "#4d624b",
        rosewood: "#7c3f35",
        brass: "#b8863b",
        studioBlue: "rgb(var(--studio-blue) / <alpha-value>)",
        mist: "#eef2ed"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        soft: "0 18px 40px rgba(32, 33, 36, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;

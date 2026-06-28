import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette (from branding JSON)
        brand: {
          DEFAULT: "#6E38D5",
          primary: "#6E38D5",
          secondary: "#440099",
          accent: "#6E38D5",
          dark: "#221551",
        },
        ink: "#2D2926",
        link: "#221551",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Arial", "sans-serif"],
        body: ["var(--font-body)", "Arial", "sans-serif"],
      },
      fontSize: {
        h1: ["56px", { lineHeight: "1.05", fontWeight: "700" }],
        h2: ["36px", { lineHeight: "1.15", fontWeight: "700" }],
      },
      borderRadius: {
        pill: "48px",
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;

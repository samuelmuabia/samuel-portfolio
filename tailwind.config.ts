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
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: "#0f172a",
        accent: "#0e7490",
      },
      boxShadow: {
        soft: "0 18px 45px -24px rgba(15, 23, 42, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;

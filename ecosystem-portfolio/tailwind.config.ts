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
        starknet: {
          bg: "#0a0b0f",
          card: "#111318",
          border: "#1e2130",
          defi: "#3b82f6",
          gaming: "#a855f7",
          rwa: "#eab308",
          ai: "#22c55e",
          privacy: "#f97316",
          infra: "#6b7280",
        },
      },
    },
  },
  plugins: [],
};
export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07090f",
        panel: "#10131d",
        line: "#242938",
        baseblue: "#0052ff",
        mint: "#41f6c3",
        coral: "#ff6b6b"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.07), 0 20px 60px rgba(0,82,255,0.18)"
      }
    }
  },
  plugins: []
};

export default config;

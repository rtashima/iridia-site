import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0D12",
        carbon: "#111418",
        stone: "#F4F4F2",
        ink: "#111315",
        mute: "#5E656C",
        line: "rgba(17, 19, 21, 0.14)",
        iris: "#0092CA",
        "iris-deep": "#0077A8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      letterSpacing: {
        display: "-0.03em",
      },
      maxWidth: {
        page: "88rem",
      },
    },
  },
  plugins: [typography],
};

export default config;

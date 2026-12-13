import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1B32",
          mid: "#0F2440",
          raised: "#16304F",
        },
        paper: "#F6F3EE",
        ivory: "#FBF9F6",
        ink: "#1A2332",
        mute: "#5C6670",
        line: "#E4DCD2",
        royal: "#1E4D7B",
        steel: "#3E5870",
        mist: "#D5DEE6",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [typography],
};

export default config;

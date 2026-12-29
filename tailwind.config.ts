import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#121212",
        surface: "#1B1B1B",
        "surface-hover": "#222222",
        orange: {
          DEFAULT: "#FD6F00",
          dark: "#E46400",
          light: "#FF8524",
        },
        muted: "#959595",
        dim: "#707070",
      },
      fontFamily: {
        sans: ["Lato", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

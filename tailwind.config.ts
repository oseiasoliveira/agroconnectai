import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        agro: {
          50: "#effaf1",
          100: "#d8f2dc",
          200: "#b4e6bd",
          300: "#7fd291",
          400: "#44b765",
          500: "#259b49",
          600: "#187c38",
          700: "#14632f",
          800: "#145029",
          900: "#114222",
        },
        soil: {
          500: "#8b6f47",
          700: "#5e4b32",
        },
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;

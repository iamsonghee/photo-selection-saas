import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#F9F9F9",
          100: "#F0F0F0",
          700: "#1A1A1A",
          900: "#0A0A0A",
        },
        neutral: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#EEEEEE",
          300: "#E5E5E5",
          400: "#D0D0D0",
          600: "#666666",
          700: "#333333",
          900: "#1A1A1A",
        },
        accent: {
          gold: "#D4AF37",
        },
      },
    },
  },
  plugins: [],
}
export default config

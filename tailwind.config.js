/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
      'brand-dark': '#1A2A44',
      'brand-light': '#B0E0E6',
      },
      fontFamily: {
        display: ["Clash Display", "sans-serif"],
        sans: ["Satoshi", "sans-serif"],
        body: ["Satoshi", "sans-serif"],
      },
      fontSize: {
        huge: "clamp(4rem, 10vw, 10rem)",
      },
    },
  },
  plugins: [],
};

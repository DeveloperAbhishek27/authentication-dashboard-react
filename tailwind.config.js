/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(to right, #0168fa, #84b5fa, #0168fa)",
      },
      colors: {
        brand: "#0168fa",
      },
    },
  },
  plugins: [],
};

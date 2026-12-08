/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        salt: "#F6F8F7",
        palm: "#12302B",
        lake: "#17A2A0",
        date: "#E0A64A",
        line: "#D5DDDA",
      },
      fontFamily: {
        display: ['"Young Serif"', "Georgia", "serif"],
        body: ['"Figtree"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
//
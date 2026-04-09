/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#0B3C6F",     // deep blue
        secondary: "#F5C518",   // yellow
        dark: "#111827",        // black-ish
        light: "#F9FAFB",       // white background
      },
    },
  },
  plugins: [],
};
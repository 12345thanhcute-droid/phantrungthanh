/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg1: "#0B1220",
          bg2: "#0F172A",
          primary: "#1D4ED8",
          accent: "#38BDF8"
        }
      }
    }
  },
  plugins: [],
};

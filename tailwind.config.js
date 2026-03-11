/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0c1020",
        mist: "#f6f6fb",
        accent: "#24b47e",
        sun: "#ffcc66"
      },
      fontFamily: {
        display: ["var(--font-display)"]
      },
      boxShadow: {
        soft: "0 20px 45px -30px rgba(15, 23, 42, 0.35)"
      }
    }
  },
  plugins: []
};



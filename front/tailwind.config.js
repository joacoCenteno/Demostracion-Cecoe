// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bna-blue': '#003087',
        'bna-light-blue': '#025c83',
        'bna-red': '#d32f2f',
        'bna-gray': '#f5f7fa',
      }
    },
  },
  plugins: [],
}
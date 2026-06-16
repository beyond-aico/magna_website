/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mesGreen: '#2E8B57', 
        mesBlue: '#1E488F',
      }
    },
  },
  plugins: [],
}
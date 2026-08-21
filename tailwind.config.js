/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f97316", // orange-500
        // primary: "#2563eb", // blue-600
        // accent: "#f97316",  // orange-500
      }
    },
  },
  plugins: [],
}

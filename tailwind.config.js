/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#111114',
          sidebar: '#3A3A3A',
          surface: '#1a1a1c',
          purple: '#7c5dfa',
          'purple-hover': '#6c4df0',
          muted: '#94a3b8',
          border: '#2d2d30',
        }
      }
    },
  },
  plugins: [],
}

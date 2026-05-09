/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gym: {
          dark: '#1e293b',
          light: '#f8fafc',
          accent: '#eab308', // Gold Accent
          gray: '#64748b'
        }
      }
    },
  },
  plugins: [],
}

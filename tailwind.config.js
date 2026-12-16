/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Blue taken from the Givand logo.
        brand: { DEFAULT: '#1d4ed8', dark: '#1a3a9c', deep: '#14275f' },
        ink: '#121c33',
        slate: '#4b5875',
        line: '#d3dbe9',
        mist: '#edf1f8',
        // One colour per supplier in the container drawing.
        cargo: { panels: '#8fb2f7', pipe: '#8593ab', tiles: '#e57a3c', fittings: '#f2c14e', doors: '#2f7f74' },
      },
      fontFamily: {
        sans: ['Barlow', 'system-ui', 'sans-serif'],
        display: ['"Barlow Semi Condensed"', 'Barlow', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

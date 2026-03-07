/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'space-dark': '#0a0e27',
        'space-darker': '#050811',
        'neon-pink': '#ff006e',
        'neon-cyan': '#00d9ff',
        'neon-purple': '#b900ff',
        'neon-green': '#39ff14',
        'neon-yellow': '#ffff00',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}


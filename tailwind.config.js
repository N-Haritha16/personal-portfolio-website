/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#07111f',
        surface: '#0f1b2d',
        surface2: '#13233a',
        primary: '#7c3aed',
        accent: '#22d3ee',
        text: '#e5eefc',
        muted: '#9eb3d1',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(34, 211, 238, 0.18)',
      },
    },
  },
  plugins: [],
}
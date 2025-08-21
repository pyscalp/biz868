/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF4500', // Orangey Red for a spicy feel
        secondary: '#FFD700', // Gold for "Manja" (pampered)
        accent: '#DC143C', // Crimson for strong CTAs
        dark: '#1a1a1a',
        light: '#f5f5f5',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right bottom, rgba(255, 69, 0, 0.8), rgba(220, 20, 60, 0.8))',
      }
    },
  },
  plugins: [],
}
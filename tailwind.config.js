/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366F1', // Indigo 500
          light: '#818CF8', // Indigo 400
          dark: '#4F46E5',  // Indigo 600
        },
        secondary: {
          DEFAULT: '#EC4899', // Pink 500
          light: '#F472B6', // Pink 400
          dark: '#DB2777',  // Pink 600
        },
        accent: '#10B981', // Emerald 500
        darkbg: '#1F2937', // Gray 800
        darktext: '#E5E7EB', // Gray 200
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      },
      keyframes: {
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#1D1F21',
          900: '#2B2E30',
          800: '#363A3D',
          700: '#464B4F',
          600: '#585C60',
        },
        toska: {
          400: '#4DB6AC',
          500: '#26A69A',
          600: '#00897B',
        },
        silver: {
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    }
  },
  plugins: [],
}

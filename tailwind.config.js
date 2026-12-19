/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./js/**/*.js"
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif SC"', 'Georgia', 'serif'],
      },
      colors: {
        wuwei: {
          red: '#9E2A2B',
          redDark: '#7A1F20',
          gold: '#C59B27',
          ink: '#18181B',
          paper: '#FAF9F6',
          stone: '#F3F1EC'
        }
      }
    }
  },
  plugins: [],
}
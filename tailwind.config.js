/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./dist/**/*.html", "./src/**/*.js"],
  theme: {
    container: {
      center: true,
      padding: '2rem'
    },
    fontFamily: {
      display: ['Segoe UI', 'sans-serif'],
      body: ['Segoe UI', 'sans-serif']
    },
    extend: {
      screens: {
        'print': {'raw': 'print'},
      }
    }
  },
  plugins: []
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0c',
        panel: '#131317',
        line: '#26262c',
        bone: '#f3efe9',
        ash: '#9b9aa3',
        red: '#e5283a',
      },
      fontFamily: {
        display: ['Anton', 'Impact', '"Arial Narrow"', 'sans-serif'],
        body: ['Barlow', '"Segoe UI"', 'system-ui', 'sans-serif'],
        script: ['Caveat', '"Segoe Script"', 'cursive'],
      },
    },
  },
  plugins: [],
};

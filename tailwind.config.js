/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'ocp-green': '#009639',
        'ocp-green-light': '#40B76A',
        'ocp-green-dark': '#006C2A',
        'ocp-blue': '#005A9C',
        'ocp-blue-light': '#4C8ECF',
        'ocp-blue-dark': '#003E6E',
      },
      backgroundImage: {
        'ocp-gradient': 'linear-gradient(to right, #009639, #005A9C)',
        'ocp-gradient-hover': 'linear-gradient(to right, #40B76A, #4C8ECF)',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        saffron: '#f4a435',
        turmeric: '#e8891a',
        chili: '#e03e2d',
        herb: '#5a9e6f',
        sky: '#4a90c4',
        cream: '#f5ede0',
        bg: {
          DEFAULT: '#0d0b08',
          surface: '#141210',
          card: '#1a1714',
        },
        border: '#2a2520',
        muted: '#7a6e65',
        'text-dim': '#a09890',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
        mono: ['DM Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};

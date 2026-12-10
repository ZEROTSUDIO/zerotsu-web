/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './*.html',
    './src/**/*.{js,css}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        dim: '#F4F1FA',
        ink: '#0A090D',
        obsidian: '#0A0812',
        purple: {
          DEFAULT: '#7C3AED',
          deep: '#5B1AA0',
          mid: '#9333EA',
          light: '#C06BF0',
          soft: '#DDD6FE',
          ink: '#1B0E33',
        },
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
        body: ['Archivo', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

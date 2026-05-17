/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        luxe: {
          dark: '#1a1a2e',
          gold: '#c9a96e',
          cream: '#f5f0e8',
          brown: '#8b6f47',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

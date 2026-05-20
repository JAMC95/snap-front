/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      keyframes: {
        progress: {
          '0%':   { transform: 'translateX(-100%)' },
          '60%':  { transform: 'translateX(-10%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      animation: {
        progress: 'progress 1.2s ease-out forwards',
      },
    },
  },
  plugins: [],
};

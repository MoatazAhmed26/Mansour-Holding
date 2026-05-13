/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#0a0a0a',
        'brand-dark': '#111111',
        'brand-card': '#1a1a1a',
        'gold': '#917955',
        'gold-light': '#ab8a59',
        'gold-dark': '#6d5b40',
        'cream': '#f9f5ee',
        'footer-bg': '#5e554b',
        'muted': '#a0a0a0',
      },
      fontFamily: {
        cairo: ['var(--font-cairo-var)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

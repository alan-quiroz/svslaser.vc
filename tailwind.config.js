/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050505',
          900: '#0c0806',
          850: '#120b08',
          800: '#1a100a',
          700: '#2a1a10',
          600: '#43291a',
        },
        ember: {
          100: '#fde8c4',
          200: '#fcd28f',
          300: '#fcc463',
          400: '#fcb42c',
          500: '#e74d02',
          600: '#b62602',
          700: '#9a0000',
          800: '#611511',
        },
      },
      fontFamily: {
        sans: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Sora', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

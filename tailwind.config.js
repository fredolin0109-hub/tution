/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#071B3A',
          dark: '#071B3A',
          secondary: '#102B55',
          card: '#132E55',
        },
        brandYellow: {
          DEFAULT: '#FACC15',
          hover: '#EAB308',
        },
        lightText: '#CBD5E1',
      },
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 50px -24px rgba(7, 27, 58, 0.75)',
        yellowGlow: '0 10px 30px -10px rgba(250, 204, 21, 0.45)',
      },
      backgroundImage: {
        'subtle-grid':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'subtle-grid': '48px 48px',
      },
    },
  },
  plugins: [],
};

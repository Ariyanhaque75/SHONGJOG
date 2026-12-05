/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#16A36A',
          deep: '#104B36',
          tint: '#EBF8F2',
          soft: '#D1F2E4',
        },
        surface: {
          bg: '#F7F9F7',
          card: '#FFFFFF',
          muted: '#F1F5F2',
        },
        ink: {
          primary: '#17231D',
          secondary: '#738078',
          muted: '#94A199',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Bengali', 'system-ui', 'sans-serif'],
        bengali: ['Noto Sans Bengali', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(16, 75, 54, 0.05), 0 1px 2px -1px rgba(16, 75, 54, 0.04)',
        elevated: '0 8px 24px -6px rgba(16, 75, 54, 0.10), 0 2px 6px -2px rgba(16, 75, 54, 0.05)',
      },
    },
  },
  plugins: [],
};

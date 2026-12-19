/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#556ee6',
        ink: '#343a40',
        muted: '#74788d',
        page: '#f8f8fb',
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', '-apple-system', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(18, 38, 63, 0.08)',
        'card-hover': '0 8px 24px rgba(18, 38, 63, 0.12)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        accent: '#10B981',
        bg: '#F9FAFB',
        text: '#111827',
        secondary: '#F59E0B',
      },
      boxShadow: {
        soft: '0 10px 25px rgba(0,0,0,0.06)',
        neumorph: '8px 8px 16px #d1d5db, -8px -8px 16px #ffffff',
      },
      backgroundImage: {
        'soft-gradient': 'linear-gradient(135deg, rgba(37,99,235,0.06), rgba(16,185,129,0.06))',
        'hero-gradient': 'rgba(16, 185, 129, 0.1)',
      }
    },
  },
  plugins: [],
}



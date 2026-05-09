/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme'
const { fontFamily } = defaultTheme

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', ...fontFamily.sans],
        body:    ['"Inter"', ...fontFamily.sans],
        sans:    ['"Inter"', ...fontFamily.sans],
      },
      colors: {
        navy:    { DEFAULT: '#0F2A4A', mid: '#1E4D8C', light: '#E8EEF7' },
        brand:   { blue: '#1A6FE8', hover: '#1558C0', light: '#EBF2FF' },
        surface: { DEFAULT: '#FFFFFF', 2: '#F1F5F9' },
        ink:     { 1: '#0F2A4A', 2: '#4A6080', 3: '#8EA3B8' },
        line:    { DEFAULT: '#DDE4ED', 2: '#C8D4E3' },
        // Legacy tokens mapped to new palette
        primary: {
          50:  '#EBF2FF',
          100: '#EBF2FF',
          200: '#C8D4E3',
          300: '#C8D4E3',
          400: '#1A6FE8',
          500: '#1A6FE8',
          550: '#1558C0',
          600: '#1A6FE8',
          650: '#1558C0',
          700: '#1558C0',
          800: '#1E4D8C',
          900: '#0F2A4A',
        },
        neutral: {
          50:  '#F8FAFC',
          100: '#F1F5F9',
          150: '#E8EEF7',
          200: '#DDE4ED',
          250: '#C8D4E3',
          300: '#C8D4E3',
          400: '#8EA3B8',
          500: '#4A6080',
          600: '#4A6080',
          700: '#1E4D8C',
          800: '#0F2A4A',
          900: '#0F2A4A',
        },
        emerald: { 400: '#34d399', 500: '#10b981', 600: '#16A34A', 650: '#15803D', 700: '#15803D' },
        red:     { 400: '#f87171', 500: '#ef4444', 600: '#DC2626', 650: '#b91c1c', 700: '#b91c1c' },
      },
      boxShadow: {
        'card':       '0 1px 4px rgba(15,42,74,0.06)',
        'card-hover': '0 4px 20px rgba(26,111,232,0.10)',
        'nav':        '0 1px 12px rgba(15,42,74,0.08)',
        'soft':       '0 2px 8px rgba(15,42,74,0.06)',
        'soft-lg':    '0 4px 20px rgba(15,42,74,0.10)',
        'subtle':     '0 1px 3px rgba(15,42,74,0.05)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      transitionDuration: { '250': '250ms', '400': '400ms' },
      spacing: { '18': '4.5rem', '22': '5.5rem', '30': '7.5rem' },
      maxWidth: { 'content': '65ch', 'wide': '80ch' },
    },
  },
  plugins: [],
}

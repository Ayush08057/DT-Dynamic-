/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ultra-Premium Light Glassmorphism System
        brand: {
          bg: '#F3F7FF',
          bgSecondary: '#E8F0FF',
          blue: '#176BFF',
          lightBlue: '#8BC5FF',
          gold: '#D6AD55',
          text: '#101B35',
          muted: '#64748B',
        },
        primary: {
          50: '#F0F6FF',
          100: '#E0EDFF',
          200: '#BA DAFF',
          300: '#8BC5FF',
          400: '#52A6FF',
          500: '#176BFF', // Primary blue
          600: '#0052E0',
          700: '#003FB3',
        },
        gold: {
          400: '#E5C175',
          500: '#D6AD55', // Premium gold
          600: '#B8903B',
        },
        slate: {
          850: '#101B35', // Main text
          650: '#64748B', // Secondary text
        },
        navy: {
          950: '#030B17',
          900: '#07182E',
          800: '#0D2342',
          700: '#14315A'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        display: ['Plus Jakarta Sans', 'sans-serif']
      },
      boxShadow: {
        'glass': '0 10px 30px rgba(23, 107, 255, 0.08)',
        'glass-hover': '0 20px 45px rgba(23, 107, 255, 0.16)',
        'glass-card': '0 12px 36px -4px rgba(23, 107, 255, 0.07)',
        'glass-button': '0 8px 24px rgba(23, 107, 255, 0.32)',
        'luxury': '0 20px 40px -15px rgba(23, 107, 255, 0.08)',
        'glow-blue': '0 0 30px rgba(23, 107, 255, 0.35)',
        'glow-gold': '0 0 25px rgba(214, 173, 85, 0.35)'
      },
      backdropBlur: {
        '2xl': '24px',
        '3xl': '32px',
      }
    },
  },
  plugins: [],
}

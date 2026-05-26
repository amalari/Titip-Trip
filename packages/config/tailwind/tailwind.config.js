/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9', // Sky blue primary for trip vibes
          600: '#0284c7',
          700: '#0369a1',
        },
        coral: {
          500: '#f43f5e', // Accent for Jastip/deals
        },
        // Algorithmic Trust design tokens
        teal: {
          50: '#f0faf9',
          100: '#d5f2ef',
          500: '#008080', // Security Teal
          600: '#006565',
          700: '#004f4f',
        },
        trust: {
          500: '#0058bb', // Trust Blue
          600: '#1471e6',
        },
        escrow: {
          held: '#F59E0B',
          released: '#10B981',
          dispute: '#EF4444',
          glow: '#CCFBF1',
        },
        bank: {
          bca: '#0060AF',
          mandiriGold: '#FDB813',
          mandiriBlue: '#003D79',
        },
        surface: {
          bg: '#f6faf9',
          on: '#181c1c',
          container: '#ebefee',
          high: '#e5e9e8',
        }
      },
      borderRadius: {
        'eight': '0.5rem',
        'twelve': '0.75rem',
        'sixteen': '1rem',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Public Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
};

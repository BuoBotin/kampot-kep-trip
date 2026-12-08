/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      opacity: {
        6: '0.06',
        7: '0.07',
        8: '0.08',
        12: '0.12',
        14: '0.14',
        16: '0.16',
        18: '0.18',
      },
      fontFamily: {
        kantumruy: [
          '"Kantumruy Pro"',
          '"Plus Jakarta Sans"',
          '"Inter"',
          'sans-serif',
        ],
        muol: [
          '"Plus Jakarta Sans"',
          '"Khmer OS Muol Light"',
          '"Moul"',
          'serif',
        ],
        heading: [
          '"Plus Jakarta Sans"',
          '"Khmer OS Battambang"',
          '"Kantumruy Pro"',
          'sans-serif',
        ],
        sans: [
          '"Inter"',
          '"Khmer OS Battambang"',
          '"Kantumruy Pro"',
          'sans-serif',
        ],
      },
      colors: {
        sand: {
          DEFAULT: '#FAF8F5',
          card: '#FFFFFF',
          border: '#E7E5E4',
          muted: '#F3EFEA',
        },
        slateDark: {
          DEFAULT: '#0F172A',
          card: '#1E293B',
          border: '#334155',
          elevated: '#273549',
        },
        coastal: {
          DEFAULT: '#0F5C6E',
          light: '#167990',
          soft: '#E6F3F6',
          darkSoft: 'rgba(15, 92, 110, 0.28)',
        },
        sunset: {
          DEFAULT: '#E06D1F',
          light: '#F28538',
          soft: '#FEF3EB',
        },
        pine: {
          DEFAULT: '#2D6A4F',
          light: '#3B8765',
          soft: '#EAF4EF',
        },
        alertRed: {
          DEFAULT: '#DC2626',
          soft: '#FEF2F2',
        },
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.03)',
        card: '0 8px 28px -4px rgba(15, 23, 42, 0.07), 0 2px 8px -2px rgba(15, 23, 42, 0.04)',
        glowTeal: '0 8px 24px -4px rgba(15, 92, 110, 0.25)',
        glowPine: '0 8px 24px -4px rgba(45, 106, 79, 0.25)',
      },
    },
  },
  plugins: [],
};

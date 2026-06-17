/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic color system matching the specs
        background: {
          primary: '#0A0A0B',
          card: '#16161A',
        },
        typography: {
          light: '#F3F4F6',
          muted: '#9CA3AF',
        },
        accent: {
          volt: '#39FF14',
          orange: '#FF4500',
        },
        // Flat tokens for quick responsive styling (e.g. text-volt, bg-dark-bg)
        'dark-bg': '#0A0A0B',
        'dark-card': '#16161A',
        'volt-green': '#39FF14',
        'orange-red': '#FF4500',
        'text-light': '#F3F4F6',
        'text-muted': '#9CA3AF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        '3.5xl': ['2rem', { lineHeight: '2.25rem' }],
        '8.5xl': ['7rem', { lineHeight: '1' }],
      },
      spacing: {
        '4.5': '1.125rem',
        '1/10': '10%',
      },
      boxShadow: {
        'volt-glow': '0 0 15px rgba(57, 255, 20, 0.4)',
        'volt-glow-hover': '0 0 25px rgba(57, 255, 20, 0.75)',
        'orange-glow': '0 0 15px rgba(255, 69, 0, 0.4)',
        'orange-glow-hover': '0 0 25px rgba(255, 69, 0, 0.75)',
        'glass-shadow': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-volt': 'pulse-volt 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-volt': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 15px rgba(57, 255, 20, 0.4)' },
          '50%': { opacity: '.8', boxShadow: '0 0 30px rgba(57, 255, 20, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}

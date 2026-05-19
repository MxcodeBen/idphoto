/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        warm: {
          50: '#faf8f5',
          100: '#f5f1ec',
          200: '#ebe4db',
          300: '#d9cfc2',
          400: '#b8a99a',
          500: '#9c8b7a',
          600: '#7a6b5d',
          700: '#5c5046',
          800: '#3d3530',
          900: '#2d2a26',
          950: '#1c1a17',
        },
        copper: {
          50: '#fdf7f3',
          100: '#faece2',
          200: '#f4d7c2',
          300: '#ebba98',
          400: '#e0966d',
          500: '#d47846',
          600: '#b76e4a',
          700: '#9b5538',
          800: '#7e4631',
          900: '#673c2b',
        },
        sage: {
          50: '#f4f7f5',
          100: '#e4ece6',
          200: '#c9d9cd',
          300: '#a3bfaa',
          400: '#7aa085',
          500: '#5b7b6e',
          600: '#476656',
          700: '#3b5245',
          800: '#324239',
          900: '#2b3730',
        },
      },
      borderRadius: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(28, 25, 23, 0.04), 0 1px 3px rgba(28, 25, 23, 0.06)',
        card: '0 1px 3px rgba(28, 25, 23, 0.04), 0 4px 12px rgba(28, 25, 23, 0.05)',
        elevated: '0 2px 4px rgba(28, 25, 23, 0.04), 0 8px 24px rgba(28, 25, 23, 0.07)',
        modal: '0 4px 8px rgba(28, 25, 23, 0.04), 0 16px 48px rgba(28, 25, 23, 0.1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'scale-in': {
          '0%': { opacity: 0, transform: 'scale(0.95)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'scale-in': 'scale-in 0.3s ease-out both',
      },
    },
  },
  plugins: [],
};

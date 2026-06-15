/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0A0C10', // page background
          surface: '#11151C', // card background
          elevated: '#171C26', // hover / elevated card
          border: '#222833', // hairline borders
        },
        ink: {
          primary: '#E7ECF3',
          secondary: '#92A0B3',
          muted: '#5C6B80',
        },
        accent: {
          DEFAULT: '#F2B84B', // calibration amber - signature color
          dim: '#9A7530',
          soft: '#2A2114',
        },
        signal: {
          green: '#5FD0A0',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'fade-bottom': 'linear-gradient(to bottom, transparent, #0A0C10)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
        'fade-up': 'fade-up 0.7s ease-out forwards',
        'scan-line': 'scan-line 6s linear infinite',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 0.5 },
          '50%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}

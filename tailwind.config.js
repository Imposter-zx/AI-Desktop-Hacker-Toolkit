/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary hacker palette
        hacker: {
          50:  '#e6fff5',
          100: '#b3ffe0',
          200: '#66ffbe',
          300: '#1aff9c',
          400: '#00ff9f',  // primary accent
          500: '#00cc7f',
          600: '#009960',
          700: '#006640',
          800: '#003320',
          900: '#001a10',
        },
        // Background system
        navy: {
          900: '#060a12',
          800: '#0a0e1a',
          700: '#0d1424',
          600: '#111827',
          500: '#162033',
          400: '#1e2d45',
          300: '#243550',
        },
        // Alert colors
        threat: {
          critical: '#ff3860',
          high:     '#ff6b2b',
          medium:   '#ffc107',
          low:      '#38d9a9',
          info:     '#74c0fc',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'scan-line':  'scanLine 3s linear infinite',
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-in':   'slideIn 0.4s ease-out',
        'blink':      'blink 1s step-end infinite',
        'matrix':     'matrix 20s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px #00ff9f40, 0 0 20px #00ff9f20' },
          '50%':      { boxShadow: '0 0 20px #00ff9f80, 0 0 40px #00ff9f40' },
        },
        scanLine: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { transform: 'translateX(-20px)', opacity: '0' },
          to:   { transform: 'translateX(0)', opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        matrix: {
          '0%':   { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 1000px' },
        },
      },
      boxShadow: {
        'glow-green':  '0 0 15px #00ff9f40, 0 0 30px #00ff9f20',
        'glow-red':    '0 0 15px #ff386040, 0 0 30px #ff386020',
        'glow-yellow': '0 0 15px #ffc10740, 0 0 30px #ffc10720',
        'panel':       '0 4px 24px rgba(0,0,0,0.6)',
        'card':        '0 2px 16px rgba(0,0,0,0.4)',
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(0,255,159,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,159,0.03) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
}

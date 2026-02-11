/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#ffffff',
        'bg-secondary': '#f8f8fc',
        'bg-tertiary': '#f0f0f5',
        'bg-elevated': '#e8e8f0',
        'gold-primary': '#c9b037',
        'gold-light': '#e8d48b',
        'gold-dark': '#9a8429',
        'silver': '#c0c0c0',
        'chrome': '#e8e8e8',
        'platinum': '#a8a8b8',
        'text-primary': '#1a1a2e',
        'text-secondary': '#2a2a3e',
        'text-tertiary': '#5a5a6e',
        'text-muted': '#8a8a9e',
        // Light theme variants from Home page
        'bg-light-primary': '#ffffff',
        'bg-light-secondary': '#f8f9fa',
        'bg-light-tertiary': '#f0f1f3',
        'bg-light-elevated': '#e8e9eb',
        'text-light-primary': '#1a1a1a',
        'text-light-secondary': '#3a3a3a',
        'text-light-tertiary': '#6a6a6a',
        'text-light-muted': '#9a9aaa',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'mesh': 'mesh-gradient 15s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'marquee': 'marquee 30s linear infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'node-pulse': 'node-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        'mesh-gradient': {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)' },
          '33%': { transform: 'translate(10%, -5%) scale(1.1)' },
          '66%': { transform: 'translate(-5%, 5%) scale(0.95)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fadeInUp': {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        'node-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.5)', opacity: '0.6' },
        }
      }
    },
  },
  plugins: [],
}

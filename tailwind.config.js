/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        raleway: ['Raleway', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        wynza: {
          yellow: 'var(--wynza-yellow)',
          black: 'var(--wynza-black)',
          white: 'var(--wynza-white)',
        },
        'cloud-blue': {
          DEFAULT: 'var(--cloud-blue)',
          hover: 'var(--cloud-blue-hover)',
        },
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        border: 'var(--border)',
        primary: 'var(--primary)',
        'muted-foreground': 'var(--muted-foreground)',
      },
      borderRadius: {
        input: 'var(--radius-input)',
        button: 'var(--radius-button)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-slow': 'fadeSlow 2.5s ease-out forwards',
        'fade-in-out': 'fadeInThenOut 4.5s ease-in-out forwards',
        'fade-juggle': 'fadeJuggle 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeSlow: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInThenOut: {
          '0%': { opacity: '0' },
          '35%': { opacity: '1' },
          '100%': { opacity: '0.5' },
        },
        fadeJuggle: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Sober, professional palette (PRD §9: objetivo, sobrio, profesional)
        ink: {
          950: '#070a12',
          900: '#0b0f1a',
          800: '#111726',
          700: '#1a2235',
          600: '#273149',
        },
        slatehaze: {
          400: '#8b98b3',
          300: '#aab4cb',
          200: '#cdd4e3',
        },
        accent: {
          // restrained steel-cyan accent — signals analysis, not flash
          DEFAULT: '#5eb0c9',
          soft: '#7cc4d9',
          deep: '#3d8aa3',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        content: '72rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-node': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.9s ease both',
        'pulse-node': 'pulse-node 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

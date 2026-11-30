/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FBF8F8',
        paper: '#F7F0F0',
        ink: {
          DEFAULT: '#1F1214',
          2: '#4A3433',
          3: '#7A5F5E',
        },
        rule: {
          DEFAULT: '#EEDCDC',
          strong: '#DFBDBD',
        },
        accent: {
          DEFAULT: '#B91C1C',
          hover: '#7F1D1D',
        },
        forest: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
          wash: '#FEF2F2',
        },
        crimson: {
          DEFAULT: '#B91C1C',
          wash: '#FEF2F2',
        },
        indigo: {
          DEFAULT: '#4F46E5',
          wash: '#EEF2FF',
        },
        teal: {
          DEFAULT: '#0F766E',
          wash: '#F0FDFA',
        },
        amber: {
          DEFAULT: '#B45309',
          wash: '#FFFBEB',
        },
        purple: {
          DEFAULT: '#7E22CE',
          wash: '#FAF5FF',
        },
        cyan: {
          DEFAULT: '#0E7490',
          wash: '#ECFEFF',
        }
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: { DEFAULT: '#131211', 2: '#1a1918', 3: '#22201f' },
        line: { DEFAULT: '#2b2927', strong: '#3a3734' },
        fog: { DEFAULT: '#ecebe9', 2: '#a9a5a0', 3: '#6e6a65' },
        ember: { DEFAULT: '#ef4444', soft: '#f87171', deep: '#b91c1c' },
        background: '#FAFAFA',
        paper: '#F4F4F5',
        ink: {
          DEFAULT: '#18181B',
          2: '#3F3F46',
          3: '#71717A',
        },
        rule: {
          DEFAULT: '#E4E4E7',
          strong: '#D4D4D8',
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
          wash: '#F4F4F5',
        },
        crimson: {
          DEFAULT: '#B91C1C',
          wash: '#F4F4F5',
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
        display: ['Fraunces', '"Noto Serif Bengali"', 'Georgia', 'serif'],
        condensed: ['Anton', '"Anek Bangla"', 'Impact', 'sans-serif'],
        tight: ['"Inter Tight"', 'Inter', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Hind Siliguri"', 'monospace'],
      },
    },
  },
  plugins: [],
}

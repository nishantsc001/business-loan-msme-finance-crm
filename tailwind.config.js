/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: '400px',
      },
      colors: {
        brand: {
          50: '#f0f5fa',
          100: '#e1ecf5',
          200: '#c3d9eb',
          300: '#94bcdd',
          400: '#5f99ca',
          500: '#387bb3',
          600: '#276196',
          700: '#204e7a',
          800: '#1d4367',
          900: '#0F2854', // Deep Navy Blue
          950: '#0B192C',
        },
        accent: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10B981', // Emerald Green
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        }
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'var(--font-hindi)', 'system-ui', '-apple-system', 'sans-serif'],
        hindi: ['var(--font-hindi)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
        'hindi-display': ['var(--font-hindi-display)', 'var(--font-hindi)', 'var(--font-sans)', 'sans-serif'],
      }
    },
  },
  plugins: [],
};

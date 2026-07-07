import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#2563EB',
          600: '#1E50A2',
          700: '#1B3A6B',
          800: '#112847',
          900: '#0A1A35',
          950: '#04101F',
        },
        water: {
          100: '#E0F2FE',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0369A1',
        },
        coral: {
          100: '#FEE2E2',
          400: '#F87171',
          500: '#E5493A',
          600: '#C93A2E',
          700: '#B91C1C',
        },
        surface: {
          0:   '#FFFFFF',
          50:  '#F7F9FC',
          100: '#EEF2F7',
          200: '#E2E8F0',
          300: '#CBD5E1',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config

import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#fafafa',
        card: {
          DEFAULT: '#141414',
          foreground: '#fafafa',
        },
        border: '#262626',
        input: '#262626',
        ring: '#8b5cf6',
        primary: {
          DEFAULT: '#8b5cf6',
          foreground: '#fafafa',
        },
        secondary: {
          DEFAULT: '#3b82f6',
          foreground: '#fafafa',
        },
        success: '#22c55e',
        muted: {
          DEFAULT: '#171717',
          foreground: '#a1a1aa',
        },
        accent: {
          DEFAULT: '#262626',
          foreground: '#fafafa',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#fafafa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
export default config

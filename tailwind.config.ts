import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        frame: {
          bg: '#1a1a2e',
          surface: '#16213e',
          card: '#0f3460',
        },
        text: {
          primary: '#e8e8e8',
          secondary: '#a0a0a0',
        },
        accent: {
          green: '#4ade80',
          gray: '#94a3b8',
          red: '#f87171',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
        'bin': '24px',
        'frame': '32px',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.3)',
        'bin': '0 2px 12px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
}
export default config
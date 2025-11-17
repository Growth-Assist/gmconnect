import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0D1B2A',
          'dark-secondary': '#1B263B',
        },
        accent: {
          orange: '#FF8C00',
        },
        background: {
          light: '#F4F7FA',
        },
        text: {
          base: '#1E293B',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
      },
      boxShadow: {
        subtle: '0 4px 8px rgba(0,0,0,0.05)',
      },
    },
  },
  plugins: [],
}
export default config


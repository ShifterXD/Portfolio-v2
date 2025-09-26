import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        purple: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
          950: '#3b0764',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          'sans-serif'
        ],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 1s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: 'rgb(55 65 81)',
            h1: {
              color: 'rgb(17 24 39)',
              fontWeight: '800',
            },
            h2: {
              color: 'rgb(17 24 39)',
              fontWeight: '700',
            },
            h3: {
              color: 'rgb(17 24 39)',
              fontWeight: '600',
            },
            'h4,h5,h6': {
              color: 'rgb(17 24 39)',
            },
            strong: {
              color: 'rgb(17 24 39)',
            },
            a: {
              color: 'rgb(168 85 247)',
              '&:hover': {
                color: 'rgb(147 51 234)',
              },
            },
            code: {
              color: 'rgb(168 85 247)',
              backgroundColor: 'rgb(243 244 246)',
              padding: '0.25rem 0.375rem',
              borderRadius: '0.25rem',
              fontWeight: '500',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
          },
        },
        dark: {
          css: {
            color: 'rgb(209 213 219)',
            h1: {
              color: 'rgb(243 244 246)',
            },
            h2: {
              color: 'rgb(243 244 246)',
            },
            h3: {
              color: 'rgb(243 244 246)',
            },
            'h4,h5,h6': {
              color: 'rgb(243 244 246)',
            },
            strong: {
              color: 'rgb(243 244 246)',
            },
            a: {
              color: 'rgb(196 181 253)',
              '&:hover': {
                color: 'rgb(216 180 254)',
              },
            },
            code: {
              color: 'rgb(196 181 253)',
              backgroundColor: 'rgb(31 41 55)',
            },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'terminal': ['Fira Code', 'Source Code Pro', 'Monaco', 'Consolas', 'monospace'],
        'mono': ['Source Code Pro', 'Fira Code', 'Monaco', 'Consolas', 'monospace'],
        'sans': ['Fira Code', 'Source Code Pro', 'Monaco', 'Consolas', 'monospace'], // Set terminal font as default
      },
      colors: {
        'terminal': {
          'green': '#00ff00',
          'bright': '#00ff41', 
          'dim': '#00cc00',
          'dark': '#008800',
          'black': '#000000',
        }
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#374151',
            fontFamily: 'Poppins, sans-serif',
            a: {
              color: '#2563eb',
              textDecoration: 'underline',
              '&:hover': {
                color: '#1d4ed8',
              },
            },
            h1: {
              color: '#111827',
              fontWeight: '700',
              fontFamily: 'Poppins, sans-serif',
            },
            h2: {
              color: '#111827',
              fontWeight: '600',
              fontFamily: 'Poppins, sans-serif',
            },
            h3: {
              color: '#111827',
              fontWeight: '600',
              fontFamily: 'Poppins, sans-serif',
            },
            code: {
              color: '#1f2937',
              backgroundColor: '#f3f4f6',
              padding: '0.2rem 0.4rem',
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
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

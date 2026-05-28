/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:      '#006BFF',
          'blue-dark': '#0052CC',
          green:     '#07794C',
          'green-light': '#36B37E',
          'stipend-green': '#36B37E',
          'apply-red': '#E53935',
          'new-orange': '#FF6B35',
        },
        card: {
          border:    '#E0E0E0',
          'border-hover': '#006BFF',
          bg:        '#FFFFFF',
        },
        page: {
          bg:        '#F7F7F7',
        },
        text: {
          primary:   '#333333',
          secondary: '#666666',
          muted:     '#999999',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card:       '0 1px 4px rgba(0,0,0,0.08)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.12)',
      }
    },
  },
  plugins: [],
};


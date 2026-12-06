/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#bcdbff',
          300: '#8ec4ff',
          400: '#59a3ff',
          500: '#3380fc',
          600: '#1d62f1',
          700: '#174edd',
          800: '#1940c4',
          900: '#1a3a9e',
          950: '#14255e',
        },
        truity: {
          charcoal: '#1f2933',
          'charcoal-light': '#2c3845',
          'charcoal-soft': '#3a4a5a',
          orange: {
            50: '#fff3ea',
            100: '#ffe0cc',
            200: '#ffc299',
            300: '#ff9d5c',
            400: '#ff7d2e',
            500: '#f5641a',
            600: '#e2550c',
            700: '#bd440c',
            800: '#973713',
            900: '#7a3013',
          },
          gold: {
            50: '#fff8e6',
            100: '#fdeec0',
            200: '#fadf86',
            300: '#f5c94a',
            400: '#edb32a',
            500: '#d99a1a',
            600: '#b87d14',
            700: '#926114',
            800: '#784e17',
            900: '#653f18',
          },
          success: {
            50: '#e9f7ef',
            100: '#c8ecd5',
            200: '#92d8ad',
            300: '#57bd7e',
            400: '#2fa45c',
            500: '#1a8a48',
            600: '#136d39',
            700: '#115830',
            800: '#104827',
            900: '#0d3a22',
          },
          neutral: {
            50: '#f7f8fa',
            100: '#eef0f4',
            200: '#e0e3e9',
            300: '#ccd2db',
            400: '#aab2c0',
            500: '#7c8595',
            600: '#5a6573',
          },
          'card-white': '#ffffff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card-truity': '0 1px 2px rgba(31,41,51,0.04), 0 4px 16px rgba(31,41,51,0.06)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-10px)', opacity: '0.2' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(22px)', opacity: '0.2' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.4s ease-out both',
        scan: 'scan 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

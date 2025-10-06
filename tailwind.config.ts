import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
    './src/widgets/**/*.{js,ts,jsx,tsx,mdx}',
    './src/modules/**/*.{js,ts,jsx,tsx,mdx}',
    './src/shared/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Pastel Background Colors
        'pastel-pink': '#fce7f3',
        'pastel-purple': '#f3e8ff',
        'pastel-blue': '#dbeafe',
        'pastel-green': '#dcfce7',
        'pastel-yellow': '#fef3c7',
        'pastel-orange': '#fed7aa',
        'pastel-rose': '#ffe4e6',
        'pastel-indigo': '#e0e7ff',
        'pastel-teal': '#ccfbf1',
        'pastel-cyan': '#cffafe',

        // Pastel Text Colors
        'pastel-text-pink': '#be185d',
        'pastel-text-purple': '#7c3aed',
        'pastel-text-blue': '#2563eb',
        'pastel-text-green': '#16a34a',
        'pastel-text-yellow': '#d97706',
        'pastel-text-orange': '#ea580c',
        'pastel-text-rose': '#e11d48',
        'pastel-text-indigo': '#4f46e5',
        'pastel-text-teal': '#0d9488',
        'pastel-text-cyan': '#0891b2',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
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
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};

export default config;

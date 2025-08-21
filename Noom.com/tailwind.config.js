/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/theme/**/*.{js,jsx,ts,tsx,html}',
  ],
  theme: {
    extend: {
      colors: {
        // Noom brand colors
        coral: {
          DEFAULT: '#FF6B6B',
          50: '#FFF5F5',
          100: '#FED7D7',
          200: '#FEB2B2',
          300: '#FC8181',
          400: '#F56565',
          500: '#FF6B6B',
          600: '#D2483B',
          700: '#B03B2F',
          800: '#822727',
          900: '#63171B',
        },
        // Primary colors (alias to coral)
        primary: {
          DEFAULT: '#FF6B6B',
          500: '#FF6B6B',
          600: '#D2483B',
          700: '#B03B2F',
        },
        // Secondary colors - Noom blue
        secondary: {
          DEFAULT: '#4A90E2',
          500: '#4A90E2',
          600: '#357ABD',
          700: '#2C5282',
        },
        // Accent colors - Noom teal
        accent: {
          DEFAULT: '#50E3C2',
          500: '#50E3C2',
          600: '#38B2AC',
          700: '#319795',
        },
        // Noom green for success states
        success: {
          DEFAULT: '#48BB78',
          500: '#48BB78',
          600: '#38A169',
          700: '#2F855A',
        },
        // Text and background colors
        dark: '#2D3748',
        light: '#F7FAFC',
        text: {
          primary: '#2D3748',
          secondary: '#718096',
        },
        // Additional Noom brand colors
        orange: {
          DEFAULT: '#FFA500',
          500: '#FFA500',
          600: '#FF8C00',
        },
        purple: {
          DEFAULT: '#9F7AEA',
          500: '#9F7AEA',
          600: '#805AD5',
        },
      },
      fontFamily: {
        sans: ['Proxima Nova', 'sans-serif'],
      },
      fontWeight: {
        normal: 400,
        medium: 500,
        bold: 700,
      },
      // Custom spacing and border radius
      borderRadius: {
        DEFAULT: '0.5rem',
        lg: '1rem',
        xl: '1.5rem',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'DEFAULT': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}

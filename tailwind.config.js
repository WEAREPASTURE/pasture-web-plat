/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#FFA07A",
        "background-light": "#fcf8fa",
        "background-dark": "#221019",
        "soft-mint-green": "#A8D8B9",
        "light-peach": "#FFDAB9",
        "powder-blue": "#B0E0E6",
        "lavender": "#E6E6FA",
      },
      fontFamily: {
        "display": ["Patrick Hand", "sans-serif"],
        "body": ["Quicksand", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "1.5rem",
        "xl": "2rem",
        "full": "9999px"
      },
      keyframes: {
        'checkmark': {
          '0%': { 
            transform: 'scale(0)',
            opacity: '0'
          },
          '50%': {
            transform: 'scale(1.1)',
          },
          '100%': { 
            transform: 'scale(1)',
            opacity: '1'
          },
        },
        'pulse-in': {
          '0%': {
            transform: 'scale(0.8)',
            opacity: '0'
          },
          '100%': {
            transform: 'scale(1)',
            opacity: '1'
          },
        },
      },
      animation: {
        'checkmark': 'checkmark 0.5s ease-out',
        'pulse-in': 'pulse-in 0.3s ease-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
    require('@tailwindcss/typography'),
  ],
}

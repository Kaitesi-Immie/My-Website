/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ocean: '#2872a1',
        cloudy: '#cbdde9',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 20px rgba(40,114,161,0.08)',
        card: '0 4px 32px rgba(40,114,161,0.12)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          400: '#22d3ee',
          500: '#06b6d4',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 12px 40px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at 10% 20%, rgba(34,211,238,.18), transparent 36%), radial-gradient(circle at 90% 10%, rgba(45,212,191,.12), transparent 30%), linear-gradient(145deg, #04070f 0%, #0b1120 48%, #020617 100%)',
      },
    },
  },
  plugins: [],
}

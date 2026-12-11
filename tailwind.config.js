/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0E0A08',
          800: '#18110E',
          700: '#211712'
        },
        navy: '#17110E',
        brand: {
          blue: '#EA580C',
          cyan: '#FB923C',
          violet: '#C2410C',
          pink: '#F97316',
          orange: '#EA580C',
          amber: '#FB923C'
        },
        mist: '#B8ABA4'
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['Manrope', '"DM Sans"', 'system-ui', 'sans-serif'],
        condensed: ['Anton', 'Manrope', 'sans-serif']
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(90deg, #C2410C 0%, #EA580C 50%, #FB923C 100%)'
      },
      boxShadow: {
        glow: '0 10px 40px -10px rgba(234, 88, 12, 0.55)',
        soft: '0 20px 50px -20px rgba(45, 16, 6, 0.22)'
      }
    }
  },
  plugins: []
};

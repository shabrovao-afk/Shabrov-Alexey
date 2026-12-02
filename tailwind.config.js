/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // FLUX semantic tokens
        canvas: '#07080B',
        'surface-1': '#0F1217',
        'surface-2': '#161A21',
        text: '#EDEFF2',
        'text-2': '#AEB4BE',
        'text-3': '#8A919C',
        action: '#FFB020',
        'action-hover': '#FFC24D',
        'on-action': '#0B0D10',
        info: '#7FDBFF',
        success: '#3DDC97',
        critical: '#FF6B5E',
        warning: '#FFD60A',
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['Martian Mono', 'monospace'],
      },
      letterSpacing: {
        'tracking-wide2': '.14em',
      },
      borderRadius: {
        pill: '999px',
      },
      backdropBlur: {
        xs: '4px',
      },
    },
  },
  plugins: [],
};

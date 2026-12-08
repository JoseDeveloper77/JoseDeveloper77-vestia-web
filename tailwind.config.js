/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // UX/UI base: design/ux-ui-base/README.md
        bg: '#FFFAFD',
        card: '#FFFFFF',
        blush: '#FFF1F8',
        line: '#F7E3EE',
        plum: '#2A1A2E',
        muted: '#7A6477',
        pink: '#C42B69',
        'pink-soft': '#EE6FA3',
        purple: '#8E3CB8',
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        btn: 'linear-gradient(90deg,#F59AC1,#C9A0EC)',
        ring: 'linear-gradient(45deg,#FFE29A,#FFAE70,#F06FA6,#B77BE0,#7F8CF0)',
        'text-grad': 'linear-gradient(90deg,#C42B69,#8E3CB8)',
      },
      boxShadow: {
        soft: '0 10px 28px rgba(183,123,224,0.14)',
        btn: '0 8px 20px rgba(240,111,166,0.25)',
      },
      keyframes: {
        scan: { '0%': { top: '0' }, '100%': { top: 'calc(100% - 4px)' } },
      },
      animation: { scan: 'scan 2.2s ease-in-out infinite alternate' },
    },
  },
  plugins: [],
};

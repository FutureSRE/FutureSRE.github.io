/** @type {import('tailwindcss').Config} */
// SENTINEL design tokens — defensive / SRE operations theme
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: { DEFAULT: '#0A0D10', 950: '#060809', 900: '#0D1115', 850: '#10151A', 800: '#141A20', 700: '#1A222A', 600: '#232D37' },
        line: { DEFAULT: '#222B34', strong: '#34404C' },
        signal: { DEFAULT: '#FFB300', soft: '#FFC94D', dim: '#8A6200' },
        secure: { DEFAULT: '#2EE59D', dim: '#16855A' },
        alert: { DEFAULT: '#FF4D4F' },
        steel: { DEFAULT: '#7FA6C9', dim: '#4C6A86' },
        fg: { DEFAULT: '#E9EDF0', mute: '#8D99A6', dim: '#5D6A77' },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        display: ['"Chakra Petch"', '"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      screens: { xs: '420px' },
      keyframes: {
        sweep: { to: { transform: 'rotate(360deg)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        ping2: { '75%, 100%': { transform: 'scale(2.4)', opacity: '0' } },
        blink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(600%)' } },
        stripes: { to: { backgroundPosition: '40px 0' } },
        flicker: { '0%,100%': { opacity: '1' }, '92%': { opacity: '1' }, '93%': { opacity: '.4' }, '94%': { opacity: '1' } },
      },
      animation: {
        sweep: 'sweep 4.5s linear infinite',
        marquee: 'marquee 45s linear infinite',
        ping2: 'ping2 1.8s cubic-bezier(0,0,0.2,1) infinite',
        blink: 'blink 1s step-end infinite',
        scan: 'scan 6s linear infinite',
        stripes: 'stripes 1.2s linear infinite',
        flicker: 'flicker 6s linear infinite',
      },
    },
  },
  plugins: [],
};

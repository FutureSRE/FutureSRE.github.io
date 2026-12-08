/** @type {import('tailwindcss').Config} */
// Premium Editorial design tokens
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F7F4',   // primary background
        stone: '#ECEDE7',   // secondary background
        card: '#FFFFFF',
        ink: '#252B2B',     // primary text
        mute: '#626C67',    // secondary text
        sage: '#748579',
        forest: '#35463E',
        line: '#DFE3DC',
        mist: '#E8EBE4',    // decorative background
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      screens: { xs: '420px' },
      maxWidth: { page: '1240px' },
    },
  },
  plugins: [],
};

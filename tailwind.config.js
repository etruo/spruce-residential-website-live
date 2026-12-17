/** @type {import('tailwindcss').Config} */
// Colors are the Spruce Residential Brand Kit v1.0 (Oct 2026), page 12.
// Approved background/foreground pairings (page 13): cream/forest, earth/highlight,
// seaspray/sand, spruce/highlight, sand/bark, mahogany/sand. See docs/BRAND.md.
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#E9E2D0',
        spruce: '#35420A',
        earth: '#797D42',
        highlight: '#DAFEA4',
        seaspray: '#88B7C1',
        bark: '#935210',
        sand: '#FFE9C0',
        forest: '#162802',
        mahogany: '#351A00',
      },
      fontFamily: {
        // One variable, set in app/layout.js. Swapping Basic Sans in is a one-line change there.
        brand: ['var(--font-brand)', 'Basic Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '28px',
      },
    },
  },
  plugins: [],
};

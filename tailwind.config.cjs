module.exports = {
  content: ['./src/**/*.{tsx,ts,js,jsx,html}', './index.html'],
  theme: {
    extend: {
      colors: {
        surface: 'var(--surface)',
        surfaceBorder: 'var(--surface-brd)'
      },
      fontFamily: {
        arabic: ['Tajawal', 'sans-serif'],
        latin: ['Inter', 'sans-serif']
      },
      spacing: {
        1: '4px', // base grid 4px
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        7: '28px',
        8: '32px'
      }
    }
  },
  plugins: []
};

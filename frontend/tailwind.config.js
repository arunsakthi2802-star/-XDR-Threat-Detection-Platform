/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0B0F19',
          card: 'rgba(17, 24, 39, 0.75)',
          border: 'rgba(31, 41, 55, 0.8)',
          blue: '#00F0FF',
          purple: '#9D00FF',
          red: '#FF3366',
          yellow: '#FFCC00',
          green: '#00FF66',
          text: '#F3F4F6',
          muted: '#9CA3AF'
        }
      },
      backdropBlur: {
        xs: '2px',
        md: '12px',
        xl: '24px'
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(0, 240, 255, 0.35)',
        'glow-purple': '0 0 20px rgba(157, 0, 255, 0.35)',
        'glow-red': '0 0 20px rgba(255, 51, 102, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
      }
    }
  },
  plugins: []
};

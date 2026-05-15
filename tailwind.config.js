/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{svelte,js,json}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#161616',
        paper: '#f5f1e8',
        panel: '#fffaf0',
        arcade: '#0f766e',
        cartridge: '#b91c1c',
        pixel: '#2563eb',
        shell: '#e7dcc8'
      },
      boxShadow: {
        soft: '0 18px 60px rgba(22, 22, 22, 0.12)'
      }
    }
  },
  plugins: []
};

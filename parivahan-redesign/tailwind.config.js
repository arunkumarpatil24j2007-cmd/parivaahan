/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ashoka: { blue: '#04477F', navy: '#062B4E' },
        saffron: '#FF671F',
        green: '#046A38',
        bg: '#F5F7FA',
        card: '#FFFFFF',
        ink: '#1A202C',
        muted: '#5A6472',
        line: '#E2E8F0',
        focus: '#0A66C2',
        danger: '#C0272D'
      },
      borderRadius: {
        xl2: '14px'
      }
    }
  },
  plugins: [],
}

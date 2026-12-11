/** @type {import('tailwindcss').Config} */
// Design tokens: "Le Tableau de Garde", the fire-station duty board (see DESIGN.md).
export default {
  // hover: utilities only on devices that really hover (no sticky hover after a tap on phones).
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Enamelled board
        board: { DEFAULT: '#F2F1EC', deep: '#E8E6DF' },
        // Black vinyl tape and text
        ink: { DEFAULT: '#111111', 2: '#3A3A38', 3: '#5E5E5A' },
        // Aluminium frame (header, footer)
        alu: { light: '#D9DBDC', DEFAULT: '#B9BCBE', edge: '#8A8F94' },
        // Red marker / the one active thing per view
        fire: { DEFAULT: '#D7261E', dark: '#B01D16' },
        // Magnetic tags
        tag: { yellow: '#F2C200', green: '#187A41' },
      },
      fontFamily: {
        sans: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        board: '80rem',
      },
    },
  },
  plugins: [],
};

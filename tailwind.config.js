/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ruby: '#AB3940',
        rhodonite: '#AC515F',
        opal: '#FE9DA7',
        cookie: '#E4D1C0',
        jeans: '#5A7A99',
        ink: '#2B1013',
        // web de marca (manual de marca v1)
        crema: '#F5E6D1',
        vino: '#6C0820',
        fresa: '#E8336D',
        rosa: '#F2DCDB',
        salvia: '#AABAAE',
        tinta: '#2B0A12',
      },
      fontFamily: {
        hn: ['"Helvetica Neue ME"', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        marca: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        guion: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Helvetica Neue ME"', 'Helvetica', 'Arial', 'sans-serif'],
        serif: ['"Helvetica Neue ME"', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

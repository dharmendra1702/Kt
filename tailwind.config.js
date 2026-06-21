/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#070A09",
        board: "#0E1714",
        boardlight: "#152019",
        copper: "#E3A263",
        coppersoft: "#C9874E",
        signal: "#57E0C9",
        silk: "#ECEFEA",
        silkdim: "#9CA8A2",
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(ellipse at center, rgba(87,224,201,0.08) 0%, rgba(7,10,9,0) 70%)',
      },
    },
  },
  plugins: [],
}

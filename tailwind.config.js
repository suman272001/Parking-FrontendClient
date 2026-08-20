/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        asphalt: "#14161A",
        concrete: "#1E2226",
        concrete2: "#262B31",
        line: "#33393F",
        signal: "#FFC72C",
        route: "#2F6FED",
        chalk: "#F5F3EE",
        chalkdim: "#9BA1A8",
        go: "#34C77B",
        stop: "#E5484D",
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', "sans-serif"],
        body: ["Manrope", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      perspective: {
        1000: "1000px",
        1500: "1500px",
        2000: "2000px",
      },
    },
  },
  plugins: [],
};

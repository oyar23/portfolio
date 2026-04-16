/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        headline: ['"Newsreader"', "serif"],
        body: ['"Plus Jakarta Sans"', "sans-serif"],
        mono: ['"DM Mono"', "monospace"],
      },
      colors: {
        primary: "var(--primary)",
        "primary-container": "var(--primary-container)",
        secondary: "var(--secondary)",
        background: "var(--background)",
        "surface-low": "var(--surface-container-low)",
        "surface-container": "var(--surface-container)",
        "surface-high": "var(--surface-container-high)",
        "surface-highest": "var(--surface-container-highest)",
        "on-surface": "var(--on-surface)",
        "on-surface-variant": "var(--on-surface-variant)",
        "secondary-container": "var(--secondary-container)",
        "on-secondary-container": "var(--on-secondary-container)",
        "outline-variant": "var(--outline-variant)",
      },
    },
  },
  plugins: [],
};

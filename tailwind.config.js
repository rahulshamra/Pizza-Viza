/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        char: {
           DEFAULT: "rgb(var(--color-char) / <alpha-value>)",
           light: "rgb(var(--color-char-light) / <alpha-value>)",
           deep: "rgb(var(--color-char-deep) / <alpha-value>)",
        },
         flour: {
           DEFAULT: "rgb(var(--color-flour) / <alpha-value>)",
           dim: "rgb(var(--color-flour-dim) / <alpha-value>)",
         },
         mozzarella: {
           DEFAULT: "rgb(var(--color-mozzarella) / <alpha-value>)",
           dark: "#C5961F",
         },
         basil: {
           DEFAULT: "rgb(var(--color-basil) / <alpha-value>)",
           dark: "#2C4D2A",
         },
         marinara: {
           DEFAULT: "rgb(var(--color-marinara) / <alpha-value>)",
           dark: "#591616",
         },
        tomato: {
          DEFAULT: "#C1440E", // charred-tomato orange, primary accent
          dark: "#9C360A",
          light: "#E0683A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        crust: "radial-gradient(circle at 1px 1px, rgb(var(--color-flour) / 0.06) 1px, transparent 0)",
      },
      boxShadow: {
        ticket: "0 6px 0 rgba(0,0,0,0.25)",
        stamp: "0 0 0 3px rgba(250,243,231,0.15)",
      },
      borderRadius: {
        ticket: "0.5rem",
      },
    },
  },
  plugins: [],
};

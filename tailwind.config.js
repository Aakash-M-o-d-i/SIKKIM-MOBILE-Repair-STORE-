/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#2D3FE7", // Electric Blue
        "secondary-fixed": "#D4FF00", // Neon Lime
        "on-secondary-fixed": "#000000",
        "background": "#0F0F0F", // Deep Charcoal
        "on-background": "#FFFFFF",
        "surface": "#131313",
        "on-surface": "#FFFFFF",
        "surface-container-lowest": "#000000",
        "surface-container-low": "#1c1b1b",
        "surface-container": "#201f1f",
        "surface-container-high": "#2a2a2a",
        "surface-container-highest": "#353534",
        "primary-container": "#2D3FE7",
        "secondary-container": "#caf300",
        "tertiary": "#c6c6c7",
        "outline": "#8f8fa2",
        "outline-variant": "#454656",
        "on-tertiary-container": "#cfd0d0",
        "on-surface-variant": "#c5c5d9",
      },
      borderRadius: {
        DEFAULT: "0px",
        lg: "0px",
        xl: "0px",
        full: "9999px"
      },
      spacing: {
        "margin-desktop": "64px",
        "section-padding": "120px",
        "base": "4px",
        "margin-mobile": "20px",
        "gutter": "24px",
        "stack-sm": "8px",
        "stack-md": "16px",
        "stack-lg": "32px",
        "section-gap": "100px",
        "container-max": "1280px"
      },
      fontFamily: {
        headline: ["Montserrat", "sans-serif"],
        display: ["Montserrat", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["120px", { lineHeight: "110px", letterSpacing: "-0.05em", fontWeight: "900" }],
        "display-lg": ["72px", { lineHeight: "1", letterSpacing: "-0.03em", fontWeight: "800" }],
        "headline-lg": ["48px", { lineHeight: "1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "label-bold": ["14px", { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "500" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }]
      }
    },
  },
  plugins: [],
}

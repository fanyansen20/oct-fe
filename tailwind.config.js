/** types {import('tailwindcss').Config} */

module.exports = {
  mode: "jit",
  purge: {
    content: ["./src/**/*.{js,ts,jsx,tsx,css}"],
  },
  safelist: [
    {
      pattern: /h-\[\d+px\]/, // match h-[20px], h-[40px], dll
    },
  ],
  theme: {
    screens: {
      mobile: { max: "575px" },
      sm: { max: "767px" },
      md: { max: "800px" },
      lg: { min: "1024px" },
      xl: { min: "1280px" },
      "2xl": { min: "1536px" },
      "2k": { min: "2048px" },
      "3k": { min: "2880px" },
      "4k": { min: "3840px" },
    },
    extend: {
      ringWidth: {
        0.5: "0.5px",
      },
      animation: {
        "slide-in": "slide-in 0.5s",
        "slide-out": "slide-out 0.5s",
        "fade-in-left": "fade-in-left 0.3s ease-out forwards",
        "fade-out-left": "fade-out-left 0.3s ease-in forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-in-left": {
          "0%": { opacity: "0", transform: "translateX(1rem)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "fade-out-left": {
          "0%": { opacity: "1", transform: "translateX(0)" },
          "100%": { opacity: "0", transform: "translateX(1rem)" },
        },
      },

      borderRadius: {
        "logistical-radius-2": "2px",
        "logistical-radius": "5px",
      },
      backgroundImage: {},
      maxWidth: {
        90: "90%",
      },
      width: {
        emailWidth: "510px",
        nameWidth: "335px",
        btnIconWidth: "40px",
        btnSmallWidth: "120px",
        btnRegularWidth: "180px",
        btnLongWidth: "220px",
        "sidebar-xl": "300px",
        inputSmall: "100px",
        inputMedium: "180px",
        inputLarge: "250px",
        inputExtraLarge: "400px",
      },

      height: {
        inherit: "inherit",
        chart: "calc((100svh - 73px - 4rem) / 2)",
      },
      boxShadow: {
        "btn-shadow-blue-light": "0px 0px 0px 4px rgba(0, 174, 239, 0.2)",
        "btn-shadow-blue-dark": "0px 0px 0px 4px rgba(0, 174, 239, 0.4)",
      },
      boxShadowColor: {},
      padding: {
        "small-x": "10px",
        "small-y": "12px",
      },
      margin: {
        "small-x": "10px",
        "small-y": "12px",
      },
    },
    fontFamily: {
      bahnschrift: ["Bahnschrift"],
    },
    fontSize: {
      "size-XS": "12px",
      "size-S": "14px",
      "size-M": "16px",
      "size-L": "20px",
      "size-XL": "24px",
      "size-2K": "28px",
      "size-3K": "34px",
      "size-4K": "36px",
    },
    opacity: {
      25: "0.25",
      50: "0.5",
      75: "0.75",
      90: "0.9",
    },
  },
};

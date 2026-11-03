import type { Config } from "tailwindcss";

/**
 * Design tokens — see docs/DESIGN_SYSTEM.md for the reasoning.
 * Palette is built around the black-and-white brand mark: white paper, black ink,
 * two material grounds (limestone for historic work, zinc for modern systems)
 * and a single bronze accent referencing restored window hardware.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        paper: "#FFFFFF",
        ink: "#000000",
        body: "#2A2A2A",
        mute: "#616161",
        rule: "#D9D6D0",
        limestone: {
          DEFAULT: "#EBE7E0",
          deep: "#DED8CE",
        },
        zinc: {
          DEFAULT: "#E8EAED",
          deep: "#D5D9DE",
        },
        bronze: {
          DEFAULT: "#7D6240",
          deep: "#5E4A30",
        },
      },
      fontFamily: {
        display: ["var(--font-caslon-display)", "Georgia", "serif"],
        serif: ["var(--font-caslon-text)", "Georgia", "serif"],
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // A restrained modular scale (ratio ≈ 1.25) on a 17px base.
        xs: ["0.8125rem", { lineHeight: "1.5" }],
        sm: ["0.9375rem", { lineHeight: "1.55" }],
        base: ["1.0625rem", { lineHeight: "1.6" }],
        lg: ["1.1875rem", { lineHeight: "1.55" }],
        xl: ["1.375rem", { lineHeight: "1.4" }],
        "2xl": ["1.75rem", { lineHeight: "1.25" }],
        "3xl": ["2.25rem", { lineHeight: "1.15" }],
        "4xl": ["3rem", { lineHeight: "1.08" }],
        "5xl": ["3.75rem", { lineHeight: "1.04" }],
        "6xl": ["4.75rem", { lineHeight: "1.0" }],
      },
      maxWidth: {
        site: "1440px",
        prose: "38rem",
        measure: "44rem",
      },
      spacing: {
        gutter: "clamp(1.25rem, 4vw, 4rem)",
        band: "clamp(4rem, 9vw, 9rem)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.2, 0.6, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

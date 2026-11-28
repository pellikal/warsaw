import type { Config } from "tailwindcss";

/**
 * Design tokens — "Contemporary Heritage + Editorial Portfolio".
 * The five approved brand colours are used exactly as supplied. Two darker derivatives
 * exist only so bronze and secondary text pass WCAG AA at text sizes (see
 * docs/DESIGN_SYSTEM.md for the computed ratios).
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
        ivory: "#F5F2EB",
        limestone: { DEFAULT: "#DCD3C4", deep: "#CBC0AD" },
        olive: { DEFAULT: "#343D30", deep: "#2A3227" },
        charcoal: "#24231F",
        bronze: { DEFAULT: "#9C8060", text: "#6A533C" },
        // Semantic aliases
        paper: "#F5F2EB",
        ink: "#24231F",
        body: "#24231F",
        mute: "#5C574E",
        rule: "#DCD3C4",
        "on-dark": "#F5F2EB",
        "on-dark-mute": "#CFC6B4",
        // Form errors: 6.9:1 on ivory (AA). Used for messages and invalid-field borders only.
        error: "#8C3A2E",
        // Form control borders: 3.68:1 on ivory (WCAG 1.4.11 needs 3:1 for control boundaries).
        field: "#857C6E",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "'Times New Roman'", "serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        xs: ["0.8125rem", { lineHeight: "1.5" }],
        sm: ["0.9375rem", { lineHeight: "1.6" }],
        base: ["1.0625rem", { lineHeight: "1.65" }],
        lg: ["1.1875rem", { lineHeight: "1.6" }],
        xl: ["1.375rem", { lineHeight: "1.45" }],
        "2xl": ["1.75rem", { lineHeight: "1.3" }],
        "3xl": ["2.25rem", { lineHeight: "1.2" }],
        "4xl": ["2.875rem", { lineHeight: "1.12" }],
        "5xl": ["3.625rem", { lineHeight: "1.06" }],
        "6xl": ["4.5rem", { lineHeight: "1.02" }],
        "7xl": ["5.5rem", { lineHeight: "1.0" }],
      },
      letterSpacing: {
        label: "0.14em",
      },
      maxWidth: {
        site: "1440px",
        prose: "38rem",
        measure: "44rem",
      },
      spacing: {
        gutter: "clamp(1.25rem, 4vw, 4.5rem)",
        band: "clamp(4.5rem, 9vw, 9.5rem)",
        "band-sm": "clamp(3rem, 6vw, 6rem)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.2, 0.6, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

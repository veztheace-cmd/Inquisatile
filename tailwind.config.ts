import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#171A25",
        ivory: "#F5F3EE",
        sage: {
          DEFAULT: "#829B83",
          dark: "#446146", // WCAG AA compliant (>5.5:1) on white & ivory for text/icons
        },
        amber: {
          DEFAULT: "#D9A66B",
          dark: "#8A5516", // WCAG AA compliant (>5.2:1) on white & ivory for text/icons
        },
        white: "#FFFFFF",
      },
      fontFamily: {
        heading: ["var(--font-manrope)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

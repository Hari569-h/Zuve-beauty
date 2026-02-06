import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // AXEL GLAMOUR Palette (Extracted from screenshots)
        glamour: {
          gold: "#C6A87C",      // The buttons and accent color
          beige: "#F9F5F0",     // Light background sections
          dark: "#1A1A1A",      // Main text
          grey: "#666666",      // Secondary text
          light: "#F5F5F5",     // Card backgrounds
        },
        neutral: {
          white: "#FFFFFF",
          black: "#000000",
        },
      },
      fontFamily: {
        // Matches the "Live in Glamour" header (Serif) and body (Sans)
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display': ['4.5rem', { lineHeight: '1.1' }],
        'heading': ['2.5rem', { lineHeight: '1.2' }],
      },
    },
  },
  plugins: [],
};
export default config;

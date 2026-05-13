/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#FDFAF4",
        ink: "#1C1209",
        gold: "#B8860B",
        wine: "#7B2D3F",
        muted: "#8C7B6B",
        card: "#F5EFE0",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-lora)", "Georgia", "serif"],
        ui: ["var(--font-dm)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        warm: "0 10px 28px rgba(28, 18, 9, 0.08)",
        card: "0 2px 0 rgba(184, 134, 11, 0.12), 0 12px 32px rgba(28, 18, 9, 0.06)",
      },
      typography: (theme) => ({
        cmr: {
          css: {
            "--tw-prose-body": theme("colors.ink"),
            "--tw-prose-headings": theme("colors.ink"),
            "--tw-prose-links": theme("colors.wine"),
            "--tw-prose-bold": theme("colors.ink"),
            "--tw-prose-quotes": theme("colors.muted"),
            "--tw-prose-quote-borders": theme("colors.gold"),
            "--tw-prose-bullets": theme("colors.gold"),
            maxWidth: "65ch",
            fontFamily: theme("fontFamily.body").join(", "),
            h1: { fontFamily: theme("fontFamily.display").join(", ") },
            h2: { fontFamily: theme("fontFamily.display").join(", ") },
            h3: { fontFamily: theme("fontFamily.display").join(", ") },
            a: {
              textDecoration: "none",
              borderBottom: "1px solid rgba(184, 134, 11, 0.45)",
              transition: "border-color 0.2s, color 0.2s",
            },
            "a:hover": {
              color: theme("colors.gold"),
              borderBottomColor: theme("colors.gold"),
            },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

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
        "game-bg": "#0a0a0f",
        "game-primary": "#6366f1",
        "game-secondary": "#8b5cf6",
        "game-accent": "#f59e0b",
        "game-gold": "#fbbf24",
        "game-card": "#1a1a2e",
        "game-border": "#16213e",
      },
      fontFamily: {
        gaming: ["Orbitron", "monospace"],
      },
      animation: {
        glow: "glow 2s ease-in-out infinite alternate",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px theme(colors.game-primary)" },
          "100%": {
            boxShadow:
              "0 0 20px theme(colors.game-primary), 0 0 30px theme(colors.game-primary)",
          },
        },
      },
    },
  },
  plugins: [],
};

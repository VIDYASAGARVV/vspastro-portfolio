/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#12112B",
        elevated: "#1B1A40",
        elevated2: "#242256",
        gold: "#C9A24B",
        goldSoft: "#E7CD8A",
        vermilion: "#B4453A",
        ivory: "#F4EFE1",
        muted: "#9C97C4",
        line: "#33305E",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        teluguDisplay: ["var(--font-tiro-telugu)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        teluguBody: ["var(--font-noto-telugu)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(201,162,75,0.35), 0 8px 30px -8px rgba(201,162,75,0.25)",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        driftSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        twinkle: "twinkle 3.2s ease-in-out infinite",
        driftSlow: "driftSlow 90s linear infinite",
        riseIn: "riseIn 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
};

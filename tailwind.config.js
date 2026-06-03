/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pageBg: "#f8fafb",
        cardBg: "#ffffff",
        brandBg: "#eef7f4",
        brandLight: "#f0faf7",
        accentPrimary: "#0d9e7a",
        accentHover: "#0a8a6a",
        navyCta: "#0a1f3d",
        textPrimary: "#0d1f18",
        textMuted: "#5a7d72",
        borderCustom: "#d0e8e0",
        
        // ASPIRE Custom Colors
        aspireBlue: "#1A3C6E",
        aspireBlueDeep: "#142e54",
        aspireTeal: "#00A8CC",
        aspireInk: "#0D1B2A",
        aspireBody: "#4A5568",
        aspireBorder: "#E2E8F0",
        aspireBgAlt: "#F4F7FC",
        aspireBgBand: "#EBF4FF",
      },
      fontFamily: {
        display: ["Montserrat", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        premium: "0 10px 30px -10px rgba(13, 158, 122, 0.08), 0 1px 3px rgba(0, 0, 0, 0.02)",
        focusGlow: "0 0 0 4px rgba(13, 158, 122, 0.15)",
        btnGlow: "0 4px 14px 0 rgba(10, 31, 61, 0.2)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulsePin: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.3)", opacity: "0.8" },
        },
        dash: {
          "to": { strokeDashoffset: "-40" }
        }
      },
      animation: {
        fadeIn: "fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        pulsePin: "pulsePin 2s infinite ease-in-out",
        dash: "dash 4s linear infinite"
      }
    },
  },
  plugins: [],
}


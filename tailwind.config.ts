import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "hsl(var(--bg))",
        panel: "hsl(var(--panel))",
        "panel-2": "hsl(var(--panel-2))",
        border: "hsl(var(--border))",
        ink: "hsl(var(--ink))",
        muted: "hsl(var(--muted))",
        accent: "hsl(var(--accent))",
        "accent-2": "hsl(var(--accent-2))",
        danger: "hsl(var(--danger))",
        success: "hsl(var(--success))",
        warn: "hsl(var(--warn))",
        paw: "hsl(var(--paw))",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"],
      },
      boxShadow: {
        glow: "0 0 0 1px hsl(var(--border)), 0 8px 40px -8px hsl(var(--accent) / 0.35)",
        "glow-soft": "0 0 24px -4px hsl(var(--accent) / 0.4)",
        inset: "inset 0 1px 0 0 hsl(var(--ink) / 0.06)",
      },
      keyframes: {
        shake: {
          "0%,100%": { transform: "translate(0,0) rotate(0)" },
          "20%": { transform: "translate(-4px,2px) rotate(-1deg)" },
          "40%": { transform: "translate(4px,-2px) rotate(1deg)" },
          "60%": { transform: "translate(-3px,-2px) rotate(-0.5deg)" },
          "80%": { transform: "translate(3px,2px) rotate(0.5deg)" },
        },
        bob: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        blink: {
          "0%,95%,100%": { transform: "scaleY(1)" },
          "97%": { transform: "scaleY(0.05)" },
        },
        twinkle: {
          "0%,100%": { opacity: "0.2" },
          "50%": { opacity: "0.8" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        glow: {
          "0%,100%": { boxShadow: "0 0 0 0 hsl(var(--accent) / 0.0)" },
          "50%": { boxShadow: "0 0 24px 2px hsl(var(--accent) / 0.5)" },
        },
      },
      animation: {
        shake: "shake 0.4s ease-in-out",
        bob: "bob 3.2s ease-in-out infinite",
        blink: "blink 5s ease-in-out infinite",
        twinkle: "twinkle 2.4s ease-in-out infinite",
        scan: "scan 4s linear infinite",
        glow: "glow 2.4s ease-in-out infinite",
      },
      backgroundImage: {
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        "grid":
          "linear-gradient(hsl(var(--border) / 0.4) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border) / 0.4) 1px, transparent 1px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050A14",
          900: "#0B1120",
          800: "#0F172A",
          700: "#1E293B",
          600: "#273549",
        },
        cyan: {
          400: "#22D3EE",
          500: "#06B6D4",
          600: "#0891B2",
        },
        indigo: {
          400: "#818CF8",
          500: "#6366F1",
          600: "#4F46E5",
        },
        surface: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "grid-navy":
          "radial-gradient(circle at 1px 1px, rgba(6,182,212,0.07) 1px, transparent 0)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "shimmer": "shimmer 2s linear infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#334155",
            "--tw-prose-headings": "#0F172A",
            "--tw-prose-links": "#06B6D4",
            "--tw-prose-code": "#6366F1",
            "--tw-prose-pre-bg": "#0F172A",
            maxWidth: "none",
          },
        },
        invert: {
          css: {
            "--tw-prose-body": "#CBD5E1",
            "--tw-prose-headings": "#F8FAFC",
            "--tw-prose-links": "#22D3EE",
            "--tw-prose-code": "#818CF8",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;

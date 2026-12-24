import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./utils/**/*.{ts,tsx}",
    "./src/themes/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      colors: {
        // Set per theme in src/themes/themes.css.
        ground: "rgb(var(--ground) / <alpha-value>)",
        white: "rgb(var(--white) / <alpha-value>)",
        red: {
          "300": "rgb(var(--red-300) / <alpha-value>)",
          "400": "rgb(var(--red-400) / <alpha-value>)",
          "500": "rgb(var(--red-500) / <alpha-value>)",
          "600": "rgb(var(--red-600) / <alpha-value>)",
          "700": "rgb(var(--red-700) / <alpha-value>)",
          "800": "rgb(var(--red-800) / <alpha-value>)",
          "900": "rgb(var(--red-900) / <alpha-value>)",
          "950": "rgb(var(--red-950) / <alpha-value>)",
        },
        slate: {
          "200": "rgb(var(--slate-200) / <alpha-value>)",
          "300": "rgb(var(--slate-300) / <alpha-value>)",
          "400": "rgb(var(--slate-400) / <alpha-value>)",
          "500": "rgb(var(--slate-500) / <alpha-value>)",
          "600": "rgb(var(--slate-600) / <alpha-value>)",
        },
        gray: {
          "200": "rgb(var(--gray-200) / <alpha-value>)",
          "400": "rgb(var(--gray-400) / <alpha-value>)",
          "500": "rgb(var(--gray-500) / <alpha-value>)",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

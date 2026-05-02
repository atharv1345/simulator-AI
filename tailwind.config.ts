import type { Config } from "tailwindcss";



export default {

  darkMode: ["class"],

  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],

  safelist: [

    { pattern: /(bg|text|border|from|to|via)-neon-(cyan|blue|red|green|purple|amber)/ },

    { pattern: /(bg|text|border)-neon-(cyan|blue|red|green|purple|amber)\/(5|10|20|30|40|50|60|70)/ },

    { pattern: /shadow-\[0_0_\d+px_hsl\(var\(--neon-(cyan|blue|red|green|purple|amber)\)\)\]/ },

  ],

  prefix: "",

  theme: {

    container: {

      center: true,

      padding: "2rem",

      screens: {

        "2xl": "1400px",

      },

    },

    extend: {

      fontFamily: {

        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],

        display: ['"Orbitron"', '"JetBrains Mono"', 'sans-serif'],

      },

      colors: {

        border: "hsl(var(--border))",

        input: "hsl(var(--input))",

        ring: "hsl(var(--ring))",

        background: "hsl(var(--background))",

        foreground: "hsl(var(--foreground))",

        success: { DEFAULT: "hsl(var(--success))", foreground: "hsl(var(--success-foreground))" },

        warning: { DEFAULT: "hsl(var(--warning))", foreground: "hsl(var(--warning-foreground))" },

        danger: { DEFAULT: "hsl(var(--danger))", foreground: "hsl(var(--danger-foreground))" },

        neon: {

          cyan: "hsl(var(--neon-cyan))",

          blue: "hsl(var(--neon-blue))",

          red: "hsl(var(--neon-red))",

          green: "hsl(var(--neon-green))",

          purple: "hsl(var(--neon-purple))",

          amber: "hsl(var(--neon-amber))",

        },

        cyber: {

          bg: "hsl(var(--cyber-bg))",

          panel: "hsl(var(--cyber-panel))",

        },

        primary: {

          DEFAULT: "hsl(var(--primary))",

          foreground: "hsl(var(--primary-foreground))",

        },

        secondary: {

          DEFAULT: "hsl(var(--secondary))",

          foreground: "hsl(var(--secondary-foreground))",

        },

        destructive: {

          DEFAULT: "hsl(var(--destructive))",

          foreground: "hsl(var(--destructive-foreground))",

        },

        muted: {

          DEFAULT: "hsl(var(--muted))",

          foreground: "hsl(var(--muted-foreground))",

        },

        accent: {

          DEFAULT: "hsl(var(--accent))",

          foreground: "hsl(var(--accent-foreground))",

        },

        popover: {

          DEFAULT: "hsl(var(--popover))",

          foreground: "hsl(var(--popover-foreground))",

        },

        card: {

          DEFAULT: "hsl(var(--card))",

          foreground: "hsl(var(--card-foreground))",

        },

        sidebar: {

          DEFAULT: "hsl(var(--sidebar-background))",

          foreground: "hsl(var(--sidebar-foreground))",

          primary: "hsl(var(--sidebar-primary))",

          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",

          accent: "hsl(var(--sidebar-accent))",

          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",

          border: "hsl(var(--sidebar-border))",

          ring: "hsl(var(--sidebar-ring))",

        },

      },

      borderRadius: {

        lg: "var(--radius)",

        md: "calc(var(--radius) - 2px)",

        sm: "calc(var(--radius) - 4px)",

      },

      keyframes: {

        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },

        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },

        "fade-in": { "0%": { opacity: "0", transform: "translateY(8px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },

        "pulse-glow": { "0%,100%": { opacity: "1", filter: "drop-shadow(0 0 8px currentColor)" }, "50%": { opacity: "0.6", filter: "drop-shadow(0 0 18px currentColor)" } },

        "flow-pulse": { "0%,100%": { transform: "scale(1)", opacity: "0.9" }, "50%": { transform: "scale(1.08)", opacity: "1" } },

        "blink": { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.3" } },

        "radar": { "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(360deg)" } },

        "ticker": { "0%": { transform: "translateY(0)" }, "100%": { transform: "translateY(-50%)" } },

      },

      animation: {

        "accordion-down": "accordion-down 0.2s ease-out",

        "accordion-up": "accordion-up 0.2s ease-out",

        "fade-in": "fade-in 0.4s ease-out",

        "pulse-glow": "pulse-glow 2s ease-in-out infinite",

        "flow-pulse": "flow-pulse 1.8s ease-in-out infinite",

        "blink": "blink 1.2s ease-in-out infinite",

        "radar": "radar 4s linear infinite",

        "ticker": "ticker 30s linear infinite",

      },

    },

  },

  plugins: [require("tailwindcss-animate")],

} satisfies Config;


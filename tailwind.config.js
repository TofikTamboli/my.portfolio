/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          dim: 'rgb(var(--ink-dim) / <alpha-value>)',
          faint: 'rgb(var(--ink-faint) / <alpha-value>)',
        },
        surface: 'rgb(var(--surface) / <alpha-value>)',
        bg: {
          DEFAULT: 'rgb(var(--bg) / <alpha-value>)',
          elev: 'rgb(var(--bg-elev) / <alpha-value>)',
        },
        border: 'rgb(var(--border) / <alpha-value>)',
        indigo: {
          primary: '#6366F1',
        },
        cyber: {
          blue: '#0EA5E9',
        },
        accent: {
          primary: 'rgb(var(--accent-primary) / <alpha-value>)',
          secondary: 'rgb(var(--accent-secondary) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        premium: '0 10px 30px rgba(15, 23, 42, 0.08)',
        indigo: '0 10px 25px -5px rgba(99, 102, 241, 0.35)',
      },
      borderRadius: {
        xl2: '20px',
      },
    },
  },
  plugins: [],
}

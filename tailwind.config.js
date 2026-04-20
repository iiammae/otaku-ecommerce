/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
        body: ['var(--font-body)'],
      },
      colors: {
        bg: 'var(--clr-bg)',
        surface: 'var(--clr-surface)',
        border: 'var(--clr-border)',
        'border-hover': 'var(--clr-border-hover)',
        primary: 'var(--clr-primary)',
        'primary-dim': 'var(--clr-primary-dim)',
        accent: 'var(--clr-accent)',
        'accent-dim': 'var(--clr-accent-dim)',
        gold: 'var(--clr-gold)',
        'gold-dim': 'var(--clr-gold-dim)',
        text: 'var(--clr-text)',
        muted: 'var(--clr-muted)',
        dim: 'var(--clr-dim)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
        sm: 'var(--radius-sm)',
      },
      transitionTimingFunction: {
        spring: 'var(--ease-spring)',
      },
      boxShadow: {
        'glow-cyan': 'var(--shadow-glow-cyan)',
        'glow-magenta': 'var(--shadow-glow-magenta)',
        'glow-gold': 'var(--shadow-glow-gold)',
      }
    },
  },
  plugins: [],
}

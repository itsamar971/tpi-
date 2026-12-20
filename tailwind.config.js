/** VINSPEQ design tokens. Colours resolve to the CSS variables in src/index.css. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      sm: '600px',
      md: '900px', // pinned / horizontal sections switch on here
      lg: '1100px',
      xl: '1320px',
    },
    extend: {
      colors: {
        navy: {
          950: 'rgb(var(--c-navy-950) / <alpha-value>)',
          900: 'rgb(var(--c-navy-900) / <alpha-value>)',
          700: 'rgb(var(--c-navy-700) / <alpha-value>)',
        },
        royal: 'rgb(var(--c-royal) / <alpha-value>)',
        gold: { DEFAULT: 'rgb(var(--c-gold) / <alpha-value>)', soft: 'rgb(var(--c-gold-soft) / <alpha-value>)' },
        steel: { 100: 'rgb(var(--c-steel-100) / <alpha-value>)', 300: 'rgb(var(--c-steel-300) / <alpha-value>)' },
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        brand: '14px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(10,31,68,0.06), 0 8px 24px -8px rgba(10,31,68,0.14)',
        lift: '0 2px 4px rgba(10,31,68,0.06), 0 24px 48px -16px rgba(10,31,68,0.28)',
        deep: '0 30px 80px -30px rgba(6,20,46,0.6)',
      },
      maxWidth: {
        shell: '1240px',
        prose: '64ch',
      },
      fontSize: {
        eyebrow: ['0.875rem', { lineHeight: '1.4', letterSpacing: '0' }],
        h1: ['clamp(2.5rem, 5.2vw, 4.25rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        h2: ['clamp(1.875rem, 3.4vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        h3: ['clamp(1.25rem, 1.8vw, 1.5rem)', { lineHeight: '1.2' }],
        lede: ['clamp(1.05rem, 1.4vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

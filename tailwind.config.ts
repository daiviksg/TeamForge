import type { Config } from 'tailwindcss'

// Values live in src/styles/tokens.css; this file only maps them to utilities.
// Colors, font sizes and font families REPLACE Tailwind's defaults on purpose,
// so off-palette classes such as `bg-blue-500` or `text-lg` don't exist.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      navy: { DEFAULT: 'var(--color-navy)', soft: 'var(--color-navy-soft)' },
      paper: { DEFAULT: 'var(--color-paper)', alt: 'var(--color-paper-alt)' },
      surface: 'var(--color-surface)',
      border: 'var(--color-border)',
      muted: 'var(--color-text-muted)',
      'on-dark-muted': 'var(--color-text-on-dark-muted)',
      accent: 'var(--color-accent)',
      teal: 'var(--color-teal)',
      error: 'var(--color-error)',
      coral: 'var(--color-coral)',
      sky: 'var(--color-sky)',
      mint: 'var(--color-mint)',
      google: {
        bg: 'var(--google-bg)',
        border: 'var(--google-border)',
        text: 'var(--google-text)',
      },
    },
    fontFamily: {
      heading: 'var(--font-heading)',
      body: 'var(--font-body)',
    },
    fontSize: {
      display: ['var(--text-display)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
      title: ['var(--text-title)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      subtitle: ['var(--text-subtitle)', { lineHeight: '1.4' }],
      body: ['var(--text-body)', { lineHeight: '1.5' }],
      small: ['var(--text-small)', { lineHeight: '1.45' }],
    },
    extend: {
      borderRadius: {
        control: 'var(--radius-control)',
        card: 'var(--radius-card)',
      },
    },
  },
} satisfies Config

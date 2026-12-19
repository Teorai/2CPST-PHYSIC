/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: 'var(--color-primary)', foreground: 'var(--color-on-primary)' },
        secondary: { DEFAULT: 'var(--color-secondary)', foreground: 'var(--color-on-secondary)' },
        accent: { DEFAULT: 'var(--color-accent)', foreground: 'var(--color-on-accent)' },
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        card: { DEFAULT: 'var(--color-card)', foreground: 'var(--color-card-foreground)' },
        muted: { DEFAULT: 'var(--color-muted)', foreground: 'var(--color-muted-foreground)' },
        border: 'var(--color-border)',
        ring: 'var(--color-ring)',
        destructive: { DEFAULT: 'var(--color-destructive)', foreground: 'var(--color-on-destructive)' },
        success: 'var(--color-success)',
        star: 'var(--color-star)',
        warm: 'var(--color-warm)',
        boss: 'var(--color-boss)',
        wave: 'var(--color-wave)',
        glow: 'var(--color-glow)',
        atom: {
          DEFAULT: 'var(--color-atom-bg)',
          orbit: 'var(--color-atom-orbit)',
          glow: 'var(--color-atom-glow)',
          warm: 'var(--color-atom-warm)',
          violet: 'var(--color-atom-violet)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Cairo', 'sans-serif'],
        heading: ['Inter', 'Cairo', 'sans-serif']
      }
    }
  },
  plugins: []
}

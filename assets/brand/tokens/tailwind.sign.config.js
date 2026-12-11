// tailwind.config (v3) — map the variables; shadcn's defaults already cover the rest.
module.exports = {
  theme: {
    extend: {
      colors: {
        success: { DEFAULT: 'hsl(var(--success))', foreground: 'hsl(var(--success-foreground))' },
        warning: 'hsl(var(--warning))',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
      },
      borderRadius: { lg: 'var(--radius)', md: 'var(--radius)', sm: 'var(--radius)' },
    },
  },
};

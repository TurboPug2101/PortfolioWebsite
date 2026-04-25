import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: 'var(--cream)',
        oat: 'var(--oat)',
        ink: 'var(--ink)',
        'ink-dim': 'var(--ink-dim)',
        'ink-faint': 'var(--ink-faint)',
        terracotta: 'var(--terracotta)',
        rule: 'var(--rule)',
      },
      fontFamily: {
        sans: ['var(--font-inter-tight)', 'ui-sans-serif', 'system-ui'],
        serif: ['var(--font-newsreader)', 'ui-serif', 'Georgia'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'SFMono-Regular'],
      },
      borderRadius: {
        none: '0',
      },
    },
  },
  plugins: [],
};

export default config;

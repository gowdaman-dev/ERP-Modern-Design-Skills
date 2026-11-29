/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class', '[data-theme="graphite"]'],
  theme: {
    extend: {
      colors: {
        mullion: {
          ground: 'var(--m-surface-ground)',
          stage: 'var(--m-surface-stage)',
          panel: 'var(--m-surface-panel)',
          card: 'var(--m-surface-card)',
          raised: 'var(--m-surface-raised)',
          well: 'var(--m-surface-well)',
          ink: 'var(--m-ink)',
          'ink-2': 'var(--m-ink-2)',
          'ink-3': 'var(--m-ink-3)',
          accent: 'var(--m-accent)',
          lime: '#D4F54A',
          mint: '#9BE8C8',
          amber: '#FFC46B',
          periwinkle: '#B9C6FF',
          ember: '#FF5B3D',
        },
      },
      borderRadius: {
        shell: 'var(--m-radius-shell)',
        card: 'var(--m-radius-card)',
        row: 'var(--m-radius-row)',
        control: 'var(--m-radius-control)',
        tile: 'var(--m-radius-tile)',
        segment: 'var(--m-radius-segment)',
        tag: 'var(--m-radius-tag)',
        keycap: 'var(--m-radius-keycap)',
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      },
      boxShadow: {
        'beveled-primary': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.18), inset 0 -1px 0 0 rgba(0, 0, 0, 0.4), 0 0 0 1px #0E0F10, 0 4px 8px -2px rgba(0, 0, 0, 0.35)',
        'beveled-secondary': 'inset 0 1px 0 0 #FFFFFF, 0 0 0 1px rgba(19, 20, 22, 0.10), 0 2px 4px -1px rgba(19, 20, 22, 0.08)',
        'tactile-card': 'inset 0 1px 0 0 var(--m-rim-highlight), 0 0 0 1px var(--m-border-subtle)',
        'tactile-kbd': 'inset 0 1px 0 0 #FFFFFF, 0 2px 0 0 #C3C8CD, 0 0 0 1px rgba(19, 20, 22, 0.12)',
      },
    },
  },
};

import type { Theme } from '@luport/site-kit/Base.astro';

// Neon cyberpunk: near-black blue background, cyan and magenta accents, system/monospace fonts only.
export const palette = {
  bg: '#07080f',
  panel: '#0e1020',
  fg: '#e6f7ff',
  cyan: '#19e6ff',
  magenta: '#ff2bd6',
  muted: '#8a93b8',
};

export const theme = {
  bg: palette.bg,
  fg: palette.fg,
  accent: palette.cyan,
  muted: palette.muted,
  fontHeading: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace',
  fontBody: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
} satisfies Theme;

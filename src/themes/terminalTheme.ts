import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

export const terminalTheme = defineTheme({
  name: 'terminal',
  extends: neutralTheme,
  typography: {
    scale: { base: 14, ratio: 1.2 },
    body: {
      family: 'Inter',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    heading: {
      family: 'JetBrains Mono',
      fallbacks: '"SF Mono", Monaco, Consolas, ui-monospace, monospace',
      weights: { 1: 'medium', 2: 'medium', 3: 'semibold', 4: 'semibold' },
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: '"SF Mono", Monaco, Consolas, ui-monospace, monospace',
    },
  },
  radius: { base: 2, multiplier: 1 },
  motion: { fast: 120, medium: 240, slow: 400, ratio: 0.75 },
  tokens: {
    '--color-background-body': ['#FAFAFA', '#0A0A0A'],
    '--color-background-surface': ['#FFFFFF', '#111111'],
    '--color-background-card': ['#FFFFFF', '#111111'],
    '--color-background-popover': ['#FFFFFF', '#141414'],
    '--color-background-muted': ['#F3F4F6', '#161616'],
    '--color-background-inverted': ['#0A0A0A', '#E5E5E5'],
    '--color-text-primary': ['#0A0A0A', '#E5E5E5'],
    '--color-text-secondary': ['#525252', '#9CA3AF'],
    '--color-text-disabled': ['#9CA3AF', '#525252'],
    '--color-accent': ['#007A42', '#00FF88'],
    '--color-on-accent': ['#FFFFFF', '#001A0E'],
    '--color-accent-muted': ['rgba(0, 122, 66, 0.12)', 'rgba(0, 255, 136, 0.14)'],
    '--color-text-accent': ['#006B39', '#00FF88'],
    '--color-icon-accent': ['#006B39', '#00FF88'],
    '--color-border': ['rgba(10, 10, 10, 0.10)', 'rgba(255, 255, 255, 0.12)'],
    '--color-border-emphasized': ['rgba(10, 10, 10, 0.20)', 'rgba(255, 255, 255, 0.22)'],
    '--color-border-control': ['rgba(10, 10, 10, 0.22)', 'rgba(255, 255, 255, 0.22)'],
    '--focus-outline-color': ['#007A42', '#00FF88'],
  },
});

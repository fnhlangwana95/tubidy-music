
import { EqualizerPreset, Theme } from './types';

export const EQUALIZER_FREQUENCIES = [60, 230, 910, 3600, 14000];

export const EQUALIZER_PRESETS: EqualizerPreset[] = [
  { name: 'Flat', values: [0, 0, 0, 0, 0] },
  { name: 'Pop', values: [-1, 2, 5, 4, -1] },
  { name: 'Rock', values: [5, 3, -2, 3, 5] },
  { name: 'Jazz', values: [4, 2, -2, 2, 4] },
  { name: 'Classical', values: [5, 4, -2, 4, 5] },
  { name: 'Hip Hop', values: [5, 4, 0, 2, 1] },
  { name: 'Electronic', values: [4, 2, -1, 3, 5] },
  { name: 'Bass Boost', values: [6, 5, 4, 0, 0] },
  { name: 'Treble Boost', values: [0, 0, 2, 4, 6] },
  { name: 'Vocal Boost', values: [-2, -1, 4, 3, -1] },
  { name: 'Latin', values: [4, 2, -1, 2, 3] },
  { name: 'Loudness', values: [7, 5, 0, 0, 6] },
  { name: 'Acoustic', values: [4, 3, 1, 3, 4] },
  { name: 'Lounge', values: [-2, 1, 3, 1, -1] },
  { name: 'Piano', values: [2, 3, 1, 3, 2] },
  { name: 'R&B', values: [5, 4, 1, 3, 2] },
  { name: 'Metal', values: [5, 2, -3, 3, 6] },
  { name: 'Dance', values: [4, 3, 1, 3, 0] },
  { name: 'Deep', values: [5, 3, 0, -2, -3] },
  { name: 'Soft', values: [2, 0, -2, 0, 3] },
  { name: 'Party', values: [6, 4, 0, 4, 6] },
  { name: 'Custom', values: [0, 0, 0, 0, 0] },
];

export const THEMES: Theme[] = [
  {
    name: 'Vibrant Blue',
    className: 'theme-vibrant-blue',
    colors: {
      primary: '#FBBF24', // Amber 400
      secondary: 'rgba(255, 255, 255, 0.1)',
      background: 'linear-gradient(135deg, #020024 0%, #090979 35%, #00d4ff 100%)',
      surface: 'rgba(10, 10, 20, 0.5)',
      textPrimary: '#FFFFFF',
      textSecondary: '#a7a7d1',
    },
  },
  {
    name: 'Midnight',
    className: 'theme-midnight',
    colors: {
      primary: '#3b82f6', secondary: '#1f2937', background: '#0f172a',
      surface: '#1e293b', textPrimary: '#e2e8f0', textSecondary: '#94a3b8',
    },
  },
  {
    name: 'Crimson',
    className: 'theme-crimson',
    colors: {
      primary: '#dc2626', secondary: '#171717', background: '#0a0a0a',
      surface: '#262626', textPrimary: '#f5f5f5', textSecondary: '#a3a3a3',
    },
  },
  {
    name: 'Forest',
    className: 'theme-forest',
    colors: {
      primary: '#16a34a', secondary: '#1a2e29', background: '#0f1f1c',
      surface: '#15322b', textPrimary: '#d1fae5', textSecondary: '#a3b8af',
    },
  },
   {
    name: 'Amethyst',
    className: 'theme-amethyst',
    colors: {
      primary: '#9333ea', secondary: '#2e1a47', background: '#1d1135',
      surface: '#392259', textPrimary: '#f3e8ff', textSecondary: '#d8b4fe',
    },
  },
  {
    name: 'Sunrise',
    className: 'theme-sunrise',
    colors: {
      primary: '#f97316', secondary: '#fffbeb', background: '#fefce8',
      surface: '#fff1f2', textPrimary: '#44403c', textSecondary: '#78716c',
    },
  },
];
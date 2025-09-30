import { DeepPartial } from '@bitdesign/sparks.sparks-theme';
import { DoronnahumThemeSchema } from "./doronnahum-tokens.js";

/**
 * override tokens for the dark theme.
 * overrides the default light theme tokens.
 */
export const darkThemeSchema: DeepPartial<DoronnahumThemeSchema> = {
  colors: {
    primary: {
      default: '#90caf9', // A lighter, vibrant blue for dark mode
      hover: '#a6d4fa',
      active: '#64b5f6',
    },
    secondary: {
      default: '#3c4043', // A dark gray for secondary elements
      hover: '#4a4e52',
      active: '#2e3133',
    },
    surface: {
      background: '#121212', // Standard dark theme background
      primary: '#1e1e1e', // Surface for primary content like cards
      secondary: '#2c2c2c', // Slightly lighter for secondary surfaces
    },
    text: {
      primary: '#e8eaed', // Off-white for primary text
      secondary: '#9e9e9e', // Gray for secondary text
      inverse: '#202124', // Dark text for light surfaces
    },
    status: {
      positive: { default: '#81c784', subtle: '#388e3c' },
      negative: { default: '#e57373', subtle: '#d32f2f' },
      warning: { default: '#ffb74d', subtle: '#f57c00' },
      info: { default: '#64b5f6', subtle: '#1976d2' },
    },
    overlay: 'rgba(0, 0, 0, 0.7)',
    finishLevel: {
      economical: '#81c784',
      standard: '#64b5f6',
      quality: '#ba68c8',
      premium: '#ffd54f',
    }
  },
  effects: {
    shadows: {
      xs: '0px 1px 2px rgba(0, 0, 0, 0.3)',
      small: '0px 2px 4px rgba(0, 0, 0, 0.35)',
      medium: '0px 4px 8px rgba(0, 0, 0, 0.4)',
      large: '0px 8px 16px rgba(0, 0, 0, 0.45)',
      xLarge: '0px 12px 24px rgba(0, 0, 0, 0.5)',
      inset: 'inset 0px 1px 2px rgba(0, 0, 0, 0.3)',
      raised: '0px 4px 12px rgba(0, 0, 0, 0.4), 0px 2px 4px rgba(0, 0, 0, 0.35)',
    },
  },
};
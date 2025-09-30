import { createTheme } from '@bitdesign/sparks.sparks-theme';
import { DoronnahumThemeSchema, doronnahumTokens } from './doronnahum-tokens.js';

/**
 * creating and declaring the doronnahum theme.
 * define the theme schema as a type variable for proper type completions.
 */
export const DoronnahumThemeProvider = createTheme<DoronnahumThemeSchema>({
  tokens: doronnahumTokens,
});

/**
 * a react hook for contextual access to design token
 * from components.
 */
export const { useTheme } = DoronnahumThemeProvider;
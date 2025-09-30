import { ReactNode, useCallback, useState } from 'react';
import classNames from 'classnames';
import { DoronnahumThemeProvider } from './doronnahum-theme-provider.js';
import { DoronnahumThemeSchema } from './doronnahum-tokens.js';
import { ThemeContext, ThemeContextValue, ThemeMode, Direction } from './theme-controller.js';
import { themeOptions } from './theme-options.js';
import styles from './doronnahum-theme.module.scss';

export type DoronnahumThemeProps = {
  /**
   * a root ReactNode for the component tree 
   * applied with the theme.
   */
  children?: ReactNode;

  /**
   * inject a class name to override to the theme.
   * this allows people to affect your theme. remove to avoid.
   */
  className?: string;

  /**
   * override tokens in the schema
   */
  overrides?: Partial<DoronnahumThemeSchema>,

  /**
   * preset of the theme.
   */
  initialTheme?: ThemeMode;
  
  /**
   * initial text direction for the theme.
   */
  initialDirection?: Direction;

  /**
   * style tags to include.
   */
  style?: React.CSSProperties,
};

/**
 * a theme for the Doron Nahum platform.
 * it provides tokens, fonts and general styling for all components,
 * with support for light/dark modes and RTL/LTR text direction.
 */
export function DoronnahumTheme({ children, initialTheme = 'light', initialDirection = 'rtl', className, style, ...rest }: DoronnahumThemeProps) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(initialTheme);
  const [direction, setDirectionState] = useState<Direction>(initialDirection);
  
  const themePreset = themeOptions[themeMode];

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeModeState(prevMode => prevMode === 'light' ? 'dark' : 'light');
  }, []);

  const setDirection = useCallback((dir: Direction) => {
    setDirectionState(dir);
  }, []);

  const toggleDirection = useCallback(() => {
    setDirectionState(prevDirection => prevDirection === 'ltr' ? 'rtl' : 'ltr');
  }, []);

  const themeContextValue: ThemeContextValue = {
    themeMode,
    toggleTheme,
    setThemeMode,
    direction,
    setDirection,
    toggleDirection,
  };
  
  return (
    <ThemeContext.Provider value={themeContextValue}>
      <DoronnahumThemeProvider.ThemeProvider
        className={classNames(styles.doronnahumTheme, className)}
        overrides={themePreset}
        dir={direction}
        {...rest}
      >
        {children}
      </DoronnahumThemeProvider.ThemeProvider>
    </ThemeContext.Provider>
  );
}
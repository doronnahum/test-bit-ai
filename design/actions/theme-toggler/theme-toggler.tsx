import React from 'react';
import classNames from 'classnames';
import { useThemeController } from '@doronnahum/design.doronnahum-theme';
import { MoonIcon } from './moon-icon.js';
import { SunIcon } from './sun-icon.js';
import styles from './theme-toggler.module.scss';

export type ThemeTogglerProps = {
  /**
   * Optional class name for custom styling.
   */
  className?: string;

  /**
   * Optional inline styles.
   */
  style?: React.CSSProperties;
};

/**
 * A visually appealing toggle switch for changing between light and dark color themes.
 * It features a smooth animation between sun and moon icons.
 * This component must be used within a DoronnahumTheme provider to function correctly.
 */
export function ThemeToggler({ className, style }: ThemeTogglerProps) {
  const themeContext = useThemeController();

  // Render nothing if the theme context is not available to prevent runtime errors.
  if (!themeContext) {
    return null;
  }

  const { themeMode, toggleTheme } = themeContext;
  const isLight = themeMode === 'light';

  return (
    <button
      type="button"
      className={classNames(
        styles.themeToggler,
        isLight ? styles.light : styles.dark,
        className
      )}
      style={style}
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      title={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
    >
      <SunIcon className={classNames(styles.icon, styles.sunIcon)} />
      <MoonIcon className={classNames(styles.icon, styles.moonIcon)} />
    </button>
  );
}
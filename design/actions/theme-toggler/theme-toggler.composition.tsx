import React from 'react';
import {
  DoronnahumTheme,
  useThemeController,
} from '@doronnahum/design.doronnahum-theme';
import { ThemeToggler } from './theme-toggler.js';

/**
 * A shared container component for demonstrating the theme toggler in a realistic context.
 * It displays a title, some text, and the ThemeToggler itself.
 * Its appearance changes based on the theme provided by the DoronnahumTheme context.
 */
const DemoContainer = () => {
  // useThemeController provides the current theme state and the function to change it.
  const { themeMode } = useThemeController();

  return (
    <div
      style={{
        backgroundColor: 'var(--colors-surface-primary)',
        color: 'var(--colors-text-default)',
        padding: 'var(--spacing-xl)',
        borderRadius: 'var(--borders-radius-large)',
        boxShadow: 'var(--effects-shadows-medium)',
        width: '320px',
        fontFamily: 'var(--typography-font-family)',
        transition:
          'background-color var(--interactions-transitions-duration-fast), color var(--interactions-transitions-duration-fast)',
      }}
    >
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--spacing-large)',
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: 'var(--typography-sizes-heading-h4)',
            fontWeight: 'var(--typography-font-weight-bold)',
          }}
        >
          Cost Estimator
        </h3>
        <ThemeToggler />
      </header>
      <main>
        <p
          style={{
            margin: 0,
            color: 'var(--colors-text-secondary)',
            fontSize: 'var(--typography-sizes-body-default)',
          }}
        >
          The current theme is <strong>{themeMode}</strong>.
          <br />
          Switch between light and dark modes for better viewing comfort.
        </p>
      </main>
    </div>
  );
};

/**
 * Basic composition to render the ThemeToggler in isolation.
 * Wrapped in DoronnahumTheme to provide the necessary context.
 */
export const BasicThemeToggler = () => (
  <DoronnahumTheme>
    <div
      style={{
        padding: 'var(--spacing-large)',
        backgroundColor: 'var(--colors-surface-background)',
        display: 'inline-block',
      }}
    >
      <ThemeToggler />
    </div>
  </DoronnahumTheme>
);

/**
 * Demonstrates the ThemeToggler in an interactive example.
 * Clicking the toggler changes the theme of the entire container.
 * Starts with the default 'light' theme.
 */
export const InteractiveTogglerExample = () => {
  return (
    <DoronnahumTheme>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 'var(--spacing-xl)',
          backgroundColor: 'var(--colors-surface-background)',
          transition:
            'background-color var(--interactions-transitions-duration-fast)',
        }}
      >
        <DemoContainer />
      </div>
    </DoronnahumTheme>
  );
};

/**
 * Demonstrates the ThemeToggler starting in 'dark' mode.
 * The `initialTheme` prop on `DoronnahumTheme` sets the starting theme.
 */
export const DarkThemeExample = () => {
  return (
    <DoronnahumTheme initialTheme="dark">
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 'var(--spacing-xl)',
          backgroundColor: 'var(--colors-surface-background)',
          transition:
            'background-color var(--interactions-transitions-duration-fast)',
        }}
      >
        <DemoContainer />
      </div>
    </DoronnahumTheme>
  );
};
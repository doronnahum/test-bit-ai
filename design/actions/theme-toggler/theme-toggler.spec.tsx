import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DoronnahumTheme, useThemeController } from '@doronnahum/design.doronnahum-theme';
import { ThemeToggler } from './theme-toggler.js';
import styles from './theme-toggler.module.scss';

// Mock the useThemeController hook and DoronnahumTheme
vi.mock('@doronnahum/design.doronnahum-theme', () => ({
  useThemeController: vi.fn(),
  DoronnahumTheme: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('ThemeToggler', () => {
  beforeEach(() => {
    // Reset mock before each test
    (useThemeController as any).mockClear();
  });

  it('should render the theme toggler button', () => {
    (useThemeController as any).mockReturnValue({ themeMode: 'light', toggleTheme: vi.fn() });
    const { container } = render(
      <DoronnahumTheme>
        <ThemeToggler />
      </DoronnahumTheme>
    );
    const button = container.querySelector(`.${styles.themeToggler}`);
    expect(button).toBeInTheDocument();
  });

  it('should toggle the theme when clicked', () => {
    const toggleTheme = vi.fn();
    (useThemeController as any).mockReturnValue({ themeMode: 'light', toggleTheme });
    const { container } = render(
      <DoronnahumTheme>
        <ThemeToggler />
      </DoronnahumTheme>
    );
    const button = container.querySelector(`.${styles.themeToggler}`);
    fireEvent.click(button as Element);
    expect(toggleTheme).toHaveBeenCalledTimes(1);
  });

  it('should render with the correct class based on the theme', () => {
    // Initial render with light theme
    const toggleThemeMock = vi.fn();
    (useThemeController as any).mockReturnValue({ themeMode: 'light', toggleTheme: toggleThemeMock });
    const { container, rerender } = render(
      <DoronnahumTheme>
        <ThemeToggler />
      </DoronnahumTheme>
    );
    const button = container.querySelector(`.${styles.themeToggler}`);
    expect(button).toHaveClass(styles.light);
    expect(button).not.toHaveClass(styles.dark);

    // Rerender with dark theme
    (useThemeController as any).mockReturnValue({ themeMode: 'dark', toggleTheme: toggleThemeMock });
    rerender(
      <DoronnahumTheme>
        <ThemeToggler />
      </DoronnahumTheme>
    );

    expect(button).toHaveClass(styles.dark);
    expect(button).not.toHaveClass(styles.light);
  });
});
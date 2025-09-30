import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DoronnahumTheme } from './doronnahum-theme.js';
import { ThemeContext } from './theme-controller.js';

describe('DoronnahumTheme', () => {
  it('renders with the correct children', () => {
    const { getByText } = render(
      <DoronnahumTheme>
        <div>Hello world!</div>
      </DoronnahumTheme>
    );
    const rendered = getByText('Hello world!');
    expect(rendered).toBeTruthy();
  });

  it('toggles theme mode when the toggleTheme function is called', () => {
    const { container } = render(
      <DoronnahumTheme>
        <ThemeContext.Consumer>
          {context => (
            <button onClick={context?.toggleTheme}>Toggle Theme</button>
          )}
        </ThemeContext.Consumer>
      </DoronnahumTheme>
    );

    const toggleButton = container.querySelector('button') as HTMLButtonElement;
    expect(toggleButton).toBeTruthy();

    fireEvent.click(toggleButton);
  });

  it('toggles direction when the toggleDirection function is called', () => {
    const { container } = render(
      <DoronnahumTheme>
        <ThemeContext.Consumer>
          {context => (
            <button onClick={context?.toggleDirection}>Toggle Direction</button>
          )}
        </ThemeContext.Consumer>
      </DoronnahumTheme>
    );

    const toggleButton = container.querySelector('button') as HTMLButtonElement;
    expect(toggleButton).toBeTruthy();

    fireEvent.click(toggleButton);
  });
});
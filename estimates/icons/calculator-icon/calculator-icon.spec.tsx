import React from 'react';
import { render } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { CalculatorIcon } from './calculator-icon.js';
import styles from './calculator-icon.module.scss';

describe('CalculatorIcon', () => {
  it('should render the calculator icon with default size', () => {
    const { container } = render(
      <MockProvider noRouter>
        <CalculatorIcon />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '24');
    expect(svgElement).toHaveAttribute('height', '24');
  });

  it('should render the calculator icon with a custom size', () => {
    const { container } = render(
      <MockProvider noRouter>
        <CalculatorIcon size={32} />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '32');
    expect(svgElement).toHaveAttribute('height', '32');
  });

  it('should apply the calculatorIcon class', () => {
    const { container } = render(
      <MockProvider noRouter>
        <CalculatorIcon />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveClass(styles.calculatorIcon);
  });
});
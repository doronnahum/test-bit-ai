import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Add } from './add.js';
import styles from './add.module.scss';

describe('Add Component', () => {
  it('should render the Add icon with default size', () => {
    const { container } = render(
      <MockProvider>
        <Add />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '24');
    expect(svgElement).toHaveAttribute('height', '24');
  });

  it('should apply the add class name to the icon', () => {
    const { container } = render(
      <MockProvider>
        <Add />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toHaveClass(styles.add);
  });

  it('should allow setting a custom size', () => {
    const { container } = render(
      <MockProvider>
        <Add size={32} />
      </MockProvider>
    );
    const svgElement = container.querySelector('svg');
    expect(svgElement).toHaveAttribute('width', '32');
    expect(svgElement).toHaveAttribute('height', '32');
  });
});
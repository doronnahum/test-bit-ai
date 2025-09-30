import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tooltip } from './tooltip.js';
import styles from './tooltip.module.scss';

describe('Tooltip', () => {
  it('should render the children', () => {
    render(
      <Tooltip content="Tooltip content">
        <span>Hover me</span>
      </Tooltip>
    );
    const childElement = screen.getByText('Hover me');
    expect(childElement).toBeInTheDocument();
  });

  it('should display tooltip content on hover', () => {
    render(
      <Tooltip content="Tooltip content">
        <span>Hover me</span>
      </Tooltip>
    );
    const container = screen.getByText('Hover me').closest(`.${styles.tooltipContainer}`);
    fireEvent.mouseEnter(container as Element);
    const tooltipContent = screen.getByText('Tooltip content');
    expect(tooltipContent).toBeVisible();
  });

  it('should apply the correct position class', () => {
    render(
      <Tooltip content="Tooltip content" position="bottom">
        <span>Hover me</span>
      </Tooltip>
    );
    const container = screen.getByText('Hover me').closest(`.${styles.tooltipContainer}`);
    fireEvent.mouseEnter(container as Element);
    const tooltipContent = screen.getByText('Tooltip content');
    expect(tooltipContent).toHaveClass(styles.bottom);
  });
});
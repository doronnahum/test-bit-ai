import React from 'react';
import { render, screen } from '@testing-library/react';
import { Badge } from './badge.js';
import styles from './badge.module.scss';

describe('Badge Component', () => {
  it('should render the badge with the provided label', () => {
    const label = 'Test Badge';
    render(<Badge label={label} />);
    const badgeElement = screen.getByText(label);
    expect(badgeElement).toBeInTheDocument();
  });

  it('should apply the correct size class', () => {
    const label = 'Small Badge';
    render(<Badge label={label} size="small" />);
    const badgeElement = screen.getByText(label).closest('div');
    expect(badgeElement).toHaveClass(styles.small);
  });

  it('should apply the correct color class', () => {
    const label = 'Primary Badge';
    render(<Badge label={label} color="primary" />);
    const badgeElement = screen.getByText(label).closest('div');
    expect(badgeElement).toHaveClass(styles.primary);
  });
});
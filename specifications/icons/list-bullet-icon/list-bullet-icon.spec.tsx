import React from 'react';
import { render } from '@testing-library/react';
import { ListBulletIcon } from './list-bullet-icon.js';
import styles from './list-bullet-icon.module.scss';

describe('ListBulletIcon', () => {
  it('should render the ListBulletIcon component', () => {
    const { container } = render(<ListBulletIcon />);
    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });

  it('should apply the listBulletIcon class', () => {
    const { container } = render(<ListBulletIcon />);
    const icon = container.querySelector('svg');
    expect(icon).toHaveClass(styles.listBulletIcon);
  });

  it('should allow setting a custom size', () => {
    const size = 32;
    const { container } = render(<ListBulletIcon size={size} />);
    const icon = container.querySelector('svg');
    expect(icon).toHaveAttribute('width', size.toString());
    expect(icon).toHaveAttribute('height', size.toString());
  });
});
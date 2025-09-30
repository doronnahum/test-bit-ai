import React from 'react';
import { render, screen } from '@testing-library/react';
import { Card } from './card.js';
import styles from './card.module.scss';

describe('Card', () => {
  it('should render the card with children', () => {
    const { container } = render(
        <Card>
          <div>Test Content</div>
        </Card>
    );
    expect(container.querySelector(`.${styles.card}`)).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should render the card with a title', () => {
    const { container } = render(
        <Card title="Test Title">
          <div>Test Content</div>
        </Card>
    );
    expect(container.querySelector(`.${styles.title}`)).toBeInTheDocument();
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('should apply interactive class when interactive prop is true', () => {
    const { container } = render(
        <Card interactive={true}>
          <div>Test Content</div>
        </Card>
    );
    expect(container.querySelector(`.${styles.interactive}`)).toBeInTheDocument();
  });
});
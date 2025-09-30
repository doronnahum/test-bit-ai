import React from 'react';
import { render, screen } from '@testing-library/react';
import { Spinner } from './spinner.js';
import styles from './spinner.module.scss';

describe('Spinner', () => {
  it('should render the spinner with default styles', () => {
    const { container } = render(<Spinner />);
    const spinnerElement = container.querySelector(`.${styles.spinner}`);
    expect(spinnerElement).toBeInTheDocument();
  });

  it('should apply a custom class name', () => {
    const customClassName = 'custom-spinner';
    const { container } = render(<Spinner className={customClassName} />);
    const spinnerElement = container.querySelector(`.${customClassName}`);
    expect(spinnerElement).toBeInTheDocument();
  });

  it('should render the visually hidden loading text', () => {
    const { container } = render(<Spinner />);
    const loadingText = container.querySelector(`.${styles.visuallyHidden}`);
    expect(loadingText).toHaveTextContent('Loading...');
  });
});
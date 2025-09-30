import React from 'react';
import { render } from '@testing-library/react';
import { Heading } from './heading.js';
import styles from './heading.module.scss';

describe('Heading Component', () => {
  it('should render the correct heading level', () => {
    const { container } = render(<Heading level={1}>Test Heading</Heading>);
    const headingElement = container.querySelector('h1');
    expect(headingElement).toBeInTheDocument();
  });

  it('should apply the correct visual level styles', () => {
    const { container } = render(<Heading level={2} visualLevel={4}>Test Heading</Heading>);
    const headingElement = container.querySelector('h2');
    expect(headingElement).toBeInTheDocument();
    expect(headingElement).toHaveClass(styles.level4);
  });

  it('should apply the custom class name', () => {
    const className = 'custom-class';
    const { container } = render(<Heading level={3} className={className}>Test Heading</Heading>);
    const headingElement = container.querySelector('h3');
    expect(headingElement).toBeInTheDocument();
    expect(headingElement).toHaveClass(className);
  });
});
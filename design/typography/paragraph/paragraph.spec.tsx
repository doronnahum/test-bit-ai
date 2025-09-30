import React from 'react';
import { render } from '@testing-library/react';
import { Paragraph } from './paragraph.js';
import styles from './paragraph.module.scss';

describe('Paragraph', () => {
  it('should render a paragraph with default element', () => {
    const { container } = render(<Paragraph>Hello World</Paragraph>);
    const paragraphElement = container.querySelector('p');
    expect(paragraphElement).toBeInTheDocument();
    expect(paragraphElement).toHaveClass(styles.paragraph);
    expect(paragraphElement).toHaveTextContent('Hello World');
  });

  it('should render a paragraph with a custom element', () => {
    const { container } = render(<Paragraph element="div">Hello World</Paragraph>);
    const divElement = container.querySelector('div');
    expect(divElement).toBeInTheDocument();
    expect(divElement).toHaveClass(styles.paragraph);
    expect(divElement).toHaveTextContent('Hello World');
  });

  it('should render a paragraph with custom class name', () => {
    const { container } = render(<Paragraph className="custom-class">Hello World</Paragraph>);
    const paragraphElement = container.querySelector('p');
    expect(paragraphElement).toBeInTheDocument();
    expect(paragraphElement).toHaveClass(styles.paragraph);
    expect(paragraphElement).toHaveClass('custom-class');
    expect(paragraphElement).toHaveTextContent('Hello World');
  });
});
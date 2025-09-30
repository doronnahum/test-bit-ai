import React from 'react';
import { render, screen } from '@testing-library/react';
import { Image } from './image.js';
import styles from './image.module.scss';

describe('Image Component', () => {
  it('should render an image with the provided src and alt attributes', () => {
    const src = 'test-image.jpg';
    const alt = 'Test image';
    const { container } = render(<Image src={src} alt={alt} />);
    const image = container.querySelector('img');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', src);
    expect(image).toHaveAttribute('alt', alt);
  });

  it('should apply the image class', () => {
    const src = 'test-image.jpg';
    const alt = 'Test image';
    const { container } = render(<Image src={src} alt={alt} />);
    const image = container.querySelector('img');
    expect(image).toHaveClass(styles.image);
  });

  it('should render with custom width and height', () => {
    const src = 'test-image.jpg';
    const alt = 'Test image';
    const width = 200;
    const height = 100;
    const { container } = render(<Image src={src} alt={alt} width={width} height={height} />);
    const image = container.querySelector('img');
    expect(image).toHaveAttribute('width', String(width));
    expect(image).toHaveAttribute('height', String(height));
  });
});
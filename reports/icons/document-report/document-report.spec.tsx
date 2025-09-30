import React from 'react';
import { render } from '@testing-library/react';
import { DocumentReport } from './document-report.js';
import styles from './document-report.module.scss';

describe('DocumentReport', () => {
  it('should render the DocumentReport icon with default size', () => {
    const { container } = render(<DocumentReport />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '24');
    expect(svgElement).toHaveAttribute('height', '24');
  });

  it('should render the DocumentReport icon with a custom size', () => {
    const { container } = render(<DocumentReport size={32} />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '32');
    expect(svgElement).toHaveAttribute('height', '32');
  });

  it('should apply the documentReport class from CSS modules', () => {
    const { container } = render(<DocumentReport />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveClass(styles.documentReport);
  });
});
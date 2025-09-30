import React from 'react';
import { render, screen } from '@testing-library/react';
import { FeaturesSection } from './features-section.js';
import styles from './features-section.module.scss';

describe('FeaturesSection', () => {
  it('should render the title and subtitle', () => {
    render(<FeaturesSection title="Test Title" subtitle="Test Subtitle" />);
    const titleElement = screen.getByText('Test Title');
    const subtitleElement = screen.getByText('Test Subtitle');
    expect(titleElement).toBeInTheDocument();
    expect(subtitleElement).toBeInTheDocument();
  });

  it('should render the default features if none are provided', () => {
    const { container } = render(<FeaturesSection />);
    const featureItems = container.querySelectorAll(`.${styles.featureItem}`);
    expect(featureItems.length).toBeGreaterThan(0);
  });

  it('should render the provided features', () => {
    const features = [
      {
        title: 'Custom Feature 1',
        description: 'Description 1',
        imageUrl: 'url1',
        imageAlt: 'alt1',
      },
      {
        title: 'Custom Feature 2',
        description: 'Description 2',
        imageUrl: 'url2',
        imageAlt: 'alt2',
      },
    ];
    const { container } = render(<FeaturesSection features={features} />);
    const featureTitles = container.querySelectorAll(`.${styles.featureTitle}`);
    expect(featureTitles.length).toBe(2);
    expect(featureTitles[0].textContent).toBe('Custom Feature 1');
    expect(featureTitles[1].textContent).toBe('Custom Feature 2');
  });
});
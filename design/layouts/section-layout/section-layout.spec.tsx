import React from 'react';
import { render, screen } from '@testing-library/react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { SectionLayout } from './section-layout.js';
import styles from './section-layout.module.scss';

describe('SectionLayout', () => {
  it('should render children content', () => {
    const { container } = render(
      <DoronnahumTheme>
        <SectionLayout>
          <div>Content</div>
        </SectionLayout>
      </DoronnahumTheme>
    );

    const content = container.querySelector(`.${styles.content}`);
    expect(content).toBeInTheDocument();
    expect(content).toHaveTextContent('Content');
  });

  it('should render title and subtitle when provided', () => {
    const titleText = 'Section Title';
    const subtitleText = 'Section Subtitle';

    const { container } = render(
      <DoronnahumTheme>
        <SectionLayout title={titleText} subtitle={subtitleText}>
          <div>Content</div>
        </SectionLayout>
      </DoronnahumTheme>
    );

    const titleElement = container.querySelector(`.${styles.title}`);
    const subtitleElement = container.querySelector(`.${styles.subtitle}`);

    expect(titleElement).toBeInTheDocument();
    expect(titleElement).toHaveTextContent(titleText);
    expect(subtitleElement).toBeInTheDocument();
    expect(subtitleElement).toHaveTextContent(subtitleText);
  });

  it('should render caption when provided', () => {
    const captionText = 'Section Caption';

    const { container } = render(
      <DoronnahumTheme>
        <SectionLayout caption={captionText}>
          <div>Content</div>
        </SectionLayout>
      </DoronnahumTheme>
    );

    const captionElement = container.querySelector(`.${styles.caption}`);
    expect(captionElement).toBeInTheDocument();
    expect(captionElement).toHaveTextContent(captionText);
  });
});
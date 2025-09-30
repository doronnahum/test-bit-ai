import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PageLayout } from './page-layout.js';
import styles from './page-layout.module.scss';

describe('PageLayout', () => {
  it('should render the title and description using react-helmet', () => {
    render(
      <MemoryRouter>
        <PageLayout title="Test Title" description="Test Description">
          <div>Content</div>
        </PageLayout>
      </MemoryRouter>
    );

    expect(document.title).toBe('Test Title');
    const metaDescription = document.querySelector('meta[name="description"]');
    expect(metaDescription?.getAttribute('content')).toBe('Test Description');
  });

  it('should render the children content', () => {
    const { container } = render(
      <MemoryRouter>
        <PageLayout title="Test Title">
          <div data-testid="content">Content</div>
        </PageLayout>
      </MemoryRouter>
    );
    const content = container.querySelector('[data-testid="content"]');
    expect(content).toBeInTheDocument();
    expect(content).toHaveTextContent('Content');
  });

  it('should apply the content className to the main content area', () => {
    const { container } = render(
      <MemoryRouter>
        <PageLayout title="Test Title" contentClassName="custom-content">
          <div>Content</div>
        </PageLayout>
      </MemoryRouter>
    );
    const content = container.querySelector(`.${styles.content}`);
    expect(content).toHaveClass('custom-content');
  });
});
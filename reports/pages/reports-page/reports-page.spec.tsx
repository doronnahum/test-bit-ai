import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { ReportsPage } from './reports-page.js';
import styles from './reports-page.module.scss';

describe('ReportsPage', () => {
  it('renders the page title', () => {
    const { container } = render(
      <MemoryRouter>
        <MockProvider>
          <ReportsPage />
        </MockProvider>
      </MemoryRouter>
    );

    const titleElement = container.querySelector(`.${styles.pageHeader} h2`);
    expect(titleElement).toHaveTextContent('Project Reports');
  });

  it('renders the "Create New Report" button', () => {
    const { container } = render(
      <MemoryRouter>
        <MockProvider>
          <ReportsPage />
        </MockProvider>
      </MemoryRouter>
    );
    const buttonElement = container.querySelector(`.${styles.actionsContainer} button`);
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveTextContent('Create New Report');
  });
});
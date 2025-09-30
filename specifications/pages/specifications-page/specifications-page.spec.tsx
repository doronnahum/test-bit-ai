import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { SpecificationsPage } from './specifications-page.js';
import styles from './specifications-page.module.scss';

describe('SpecificationsPage', () => {
  it('renders the page title', () => {
    const { container } = render(
      <MockProvider>
        <SpecificationsPage />
      </MockProvider>
    );

    const headingElement = container.querySelector('h1');
    expect(headingElement).toBeInTheDocument();
    expect(headingElement).toHaveTextContent('My Specifications');
  });

  it('renders the create new button', () => {
    const { container } = render(
      <MockProvider>
        <SpecificationsPage />
      </MockProvider>
    );

    const buttonElement = container.querySelector('button');
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveTextContent('Create New');
  });

  it('renders SpecificationList when specifications are available', () => {
    const mockData = [
      {
        id: '1',
        name: 'Test Specification',
        description: 'A test specification',
        quantity: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    const { container } = render(
      <MockProvider>
        <SpecificationsPage mockData={mockData} />
      </MockProvider>
    );

    const specificationListElement = container.querySelector(`.${styles.specificationsPage} main`);
    expect(specificationListElement).toBeInTheDocument();
    expect(screen.getByText('Test Specification')).toBeInTheDocument();
  });
});
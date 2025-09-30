import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockEstimates, Estimate } from '@doronnahum/estimates.entities.estimate';
import { EstimateList } from './estimate-list.js';
import styles from './estimate-list.module.scss';

describe('EstimateList', () => {
  const estimates = mockEstimates();

  it('should render a list of estimates', () => {
    const { container } = render(
      <MockProvider>
        <EstimateList estimates={estimates} />
      </MockProvider>
    );

    const estimateCards = container.querySelectorAll(`.${styles.cardLink}`);
    expect(estimateCards).toHaveLength(estimates.length);
  });

  it('should display the estimate name and description', () => {
    const { container } = render(
      <MockProvider>
        <EstimateList estimates={estimates} />
      </MockProvider>
    );

    const firstEstimate = estimates[0];
    const nameElement = screen.getByText(firstEstimate.name);
    const descriptionElement = container.querySelector(`.${styles.description}`);

    expect(nameElement).toBeInTheDocument();
    expect(descriptionElement).toBeInTheDocument();
  });

  it('should format the creation date correctly', () => {
    const { container } = render(
      <MockProvider>
        <EstimateList estimates={estimates} />
      </MockProvider>
    );

    const firstEstimate = estimates[0];
    const formattedDate = new Date(firstEstimate.createdAt).toLocaleDateString('he-IL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const dateElement = container.querySelector(`.${styles.date}`);
    expect(dateElement).toHaveTextContent(`נוצר ב: ${formattedDate}`);
  });
});
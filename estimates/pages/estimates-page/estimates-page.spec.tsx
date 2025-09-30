import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockEstimates as createMockEstimates, type PlainEstimate } from '@doronnahum/estimates.entities.estimate';
import { EstimatesPage } from './estimates-page.js';
import styles from './estimates-page.module.scss';

const mockEstimates: PlainEstimate[] = createMockEstimates().map(est => est.toObject());

describe('EstimatesPage', () => {
  it('renders the "My Estimates" heading', () => {
    render(
      <MockProvider>
        <EstimatesPage mockEstimates={mockEstimates} />
      </MockProvider>
    );
    expect(screen.getByRole('heading', { level: 1, name: 'My Estimates' })).toBeInTheDocument();
  });

  it('renders EstimateList when estimates are available', () => {
    const { container } = render(
      <MockProvider>
        <EstimatesPage mockEstimates={mockEstimates} />
      </MockProvider>
    );
    expect(container.querySelector('.estimateList')).toBeInTheDocument();
  });

  it('renders empty state when no estimates are available', () => {
    render(
      <MockProvider>
        <EstimatesPage mockEstimates={[]} />
      </MockProvider>
    );
    expect(screen.getByRole('heading', { level: 3, name: 'No Estimates Yet' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Create First Estimate' })).toBeInTheDocument();
  });
});
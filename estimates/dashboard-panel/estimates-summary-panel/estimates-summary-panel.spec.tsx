import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockEstimates as createMockEstimates, PlainEstimate } from '@doronnahum/estimates.entities.estimate';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { useListEstimates } from '@doronnahum/estimates.hooks.use-estimates';
import { vi } from 'vitest';
import styles from './estimates-summary-panel.module.scss';
import { EstimatesSummaryPanel } from './estimates-summary-panel.js';

// Mock the useListEstimates hook
vi.mock('@doronnahum/estimates.hooks.use-estimates', () => ({
  useListEstimates: vi.fn(),
}));

// Convert mock estimates to PlainEstimate array for consistency with mockData prop
const mockEstimatesData: PlainEstimate[] = createMockEstimates().map(est => est.toObject());

describe('EstimatesSummaryPanel', () => {
  // Before each test, reset mocks and provide a default mock implementation
  beforeEach(() => {
    vi.clearAllMocks();
    (useListEstimates as any).mockReturnValue({
      estimates: mockEstimatesData,
      loading: false,
      error: undefined,
      refetch: vi.fn(),
    });
  });

  it('renders the component with data', async () => {
    const { container } = render(
      <DoronnahumTheme>
        <MockProvider>
          <EstimatesSummaryPanel mockEstimates={mockEstimatesData} />
        </MockProvider>
      </DoronnahumTheme>
    );

    await waitFor(() => {
        expect(container.querySelector(`.${styles.estimatesSummaryPanel}`)).toBeInTheDocument();
        expect(container.querySelector(`.${styles.title}`)).toHaveTextContent('Estimates Summary');
        expect(screen.getByText('Total Estimates')).toBeInTheDocument();
        expect(screen.getByText(new RegExp(mockEstimatesData.length.toString()))).toBeInTheDocument(); // Check for total estimates count
    });
  });

  it('renders the component with empty state', async () => {
    // Override mock to return empty estimates
    (useListEstimates as any).mockReturnValue({
      estimates: [],
      loading: false,
      error: undefined,
      refetch: vi.fn(),
    });

    const { container } = render(
      <DoronnahumTheme>
        <MockProvider>
          <EstimatesSummaryPanel mockEstimates={[]} />
        </MockProvider>
      </DoronnahumTheme>
    );

    await waitFor(() => {
        expect(container.querySelector(`.${styles.estimatesSummaryPanel}`)).toBeInTheDocument();
        expect(container.querySelector(`.${styles.emptyState}`)).toBeInTheDocument();
        expect(screen.getByText('Create Your First Estimate')).toBeInTheDocument();
    });
  });

  it('renders loading state', async () => {
    // Override mock to return loading true
    (useListEstimates as any).mockReturnValue({
      estimates: undefined,
      loading: true,
      error: undefined,
      refetch: vi.fn(),
    });

    const { container } = render(
      <DoronnahumTheme>
        <MockProvider>
          {/* Do not pass mockEstimates prop to ensure the hook's loading state is used */}
          <EstimatesSummaryPanel />
        </MockProvider>
      </DoronnahumTheme>
    );

    await waitFor(() => {
        const skeletonElement = container.querySelector(`.${styles.skeleton}`);
        expect(skeletonElement).toBeInTheDocument();
        expect(screen.queryByText('Estimates Summary')).not.toBeInTheDocument(); // Actual content should not be present
    });
  });

  it('renders error state', async () => {
    // Override mock to return an error
    (useListEstimates as any).mockReturnValue({
      estimates: undefined,
      loading: false,
      error: new Error('Failed to fetch estimates'),
      refetch: vi.fn(),
    });

    const { container } = render(
      <DoronnahumTheme>
        <MockProvider>
          <EstimatesSummaryPanel />
        </MockProvider>
      </DoronnahumTheme>
    );

    await waitFor(() => {
        expect(container.querySelector(`.${styles.stateTitle}`)).toHaveTextContent('Failed to load estimates');
        expect(screen.getByText('There was an issue fetching your estimates data. Please try again.')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Try Again' })).toBeInTheDocument();
    });
  });
});
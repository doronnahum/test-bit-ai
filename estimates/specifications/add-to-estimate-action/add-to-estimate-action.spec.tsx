import { render, fireEvent, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockEstimates } from '@doronnahum/estimates.entities.estimate';
import { AddToEstimateAction } from './add-to-estimate-action.js'; // Use barrel file for import

// Mock the useSaveEstimate hook
const mockSaveEstimate = vi.fn();
const mockUseSaveEstimate = vi.fn(() => [
  mockSaveEstimate,
  { loading: false, error: undefined },
]);

vi.mock('@doronnahum/estimates.hooks.use-estimates', () => ({
  useSaveEstimate: mockUseSaveEstimate,
}));

const [mockEstimate] = mockEstimates();

describe('AddToEstimateAction', () => {
  beforeEach(() => {
    // Reset mocks before each test
    mockSaveEstimate.mockClear();
    mockUseSaveEstimate.mockClear();
    // Default successful save for tests
    mockSaveEstimate.mockResolvedValue({
      data: { saveEstimate: { id: 'new-estimate-id' } },
      errors: undefined,
    });
  });

  it('should render the button with the correct label', () => {
    render(
      <MockProvider>
        <AddToEstimateAction
          estimate={mockEstimate}
          specificationItemId="spec-item-123"
          finishLevel="standard"
        />
      </MockProvider>
    );
    const button = screen.getByText('Add to Estimate');
    expect(button).toBeInTheDocument();
  });

  it('should call saveEstimate when the button is clicked', async () => {
    render(
      <MockProvider>
        <AddToEstimateAction
          estimate={mockEstimate}
          specificationItemId="spec-item-123"
          finishLevel="standard"
        />
      </MockProvider>
    );
    const button = screen.getByText('Add to Estimate');
    fireEvent.click(button);

    await vi.waitFor(() => {
      expect(mockSaveEstimate).toHaveBeenCalledTimes(1);
    });

    const expectedItems = [
      ...mockEstimate.items.map((item) => ({
        specificationItemId: item.specificationItemId,
        finishLevel: item.finishLevel,
        quantity: item.quantity,
        cost: item.cost,
      })),
      {
        specificationItemId: 'spec-item-123',
        finishLevel: 'standard',
        quantity: 1, // Default quantity
        cost: expect.any(Number), // Math.random makes cost unpredictable
      },
    ];
    expect(mockSaveEstimate).toHaveBeenCalledWith({
      id: mockEstimate.id,
      name: mockEstimate.name,
      description: mockEstimate.description,
      items: expectedItems,
    });
  });

  it('should call onSuccess callback on successful addition', async () => {
    const onSuccess = vi.fn();
    render(
      <MockProvider>
        <AddToEstimateAction
          estimate={mockEstimate}
          specificationItemId="spec-item-success"
          finishLevel="standard"
          onSuccess={onSuccess}
        />
      </MockProvider>
    );
    const button = screen.getByText('Add to Estimate');
    fireEvent.click(button);

    await vi.waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
  });

  it('should call onError callback on error during addition', async () => {
    const onError = vi.fn();
    const mockError = new Error('Failed to save');
    mockSaveEstimate.mockRejectedValue(mockError); // Mock rejection
    mockUseSaveEstimate.mockReturnValue([
      mockSaveEstimate,
      { loading: false, error: mockError },
    ]); // Also set error in hook state for useEffect to pick up

    render(
      <MockProvider>
        <AddToEstimateAction
          estimate={mockEstimate}
          specificationItemId="spec-item-error"
          finishLevel="standard"
          onError={onError}
        />
      </MockProvider>
    );
    const button = screen.getByText('Add to Estimate');
    fireEvent.click(button);

    await vi.waitFor(() => {
      expect(mockSaveEstimate).toHaveBeenCalledTimes(1);
      expect(onError).toHaveBeenCalledTimes(1);
      expect(onError).toHaveBeenCalledWith(mockError);
    });
  });

  it('should disable the button when loading', () => {
    mockUseSaveEstimate.mockReturnValue([
      mockSaveEstimate,
      { loading: true, error: undefined },
    ]);

    render(
      <MockProvider>
        <AddToEstimateAction
          estimate={mockEstimate}
          specificationItemId="spec-item-123"
          finishLevel="standard"
        />
      </MockProvider>
    );
    const button = screen.getByText('Adding...');
    expect(button).toBeDisabled();
  });

  it('should display custom label', () => {
    render(
      <MockProvider>
        <AddToEstimateAction
          estimate={mockEstimate}
          specificationItemId="spec-item-123"
          finishLevel="standard"
          label="Custom Add"
        />
      </MockProvider>
    );
    expect(screen.getByText('Custom Add')).toBeInTheDocument();
  });
});
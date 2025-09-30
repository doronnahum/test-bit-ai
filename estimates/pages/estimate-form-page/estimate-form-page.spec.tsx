import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import {
  useGetEstimate,
  useSaveEstimate,
} from '@doronnahum/estimates.hooks.use-estimates';
import { useListSpecificationItems } from '@doronnahum/specifications.hooks.use-specifications';
import { vi } from 'vitest';
import { EstimateFormPage } from './estimate-form-page.js';
import styles from './estimate-form-page.module.scss';

vi.mock('@doronnahum/estimates.hooks.use-estimates');
vi.mock('@doronnahum/specifications.hooks.use-specifications');

const mockUseGetEstimate = vi.mocked(useGetEstimate);
const mockUseListSpecificationItems = vi.mocked(useListSpecificationItems);
const mockUseSaveEstimate = vi.mocked(useSaveEstimate);

describe('EstimateFormPage', () => {
  const mockEstimate = {
    id: 'est-123',
    name: 'Test Estimate',
    description: 'A test estimate',
    items: [],
    totalCost: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    toObject: vi.fn(() => ({
      id: 'est-123',
      name: 'Test Estimate',
      description: 'A test estimate',
      items: [],
      totalCost: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }))
  };

  const mockSpecificationItems = [
    {
      id: 'spec-1',
      name: 'Test Spec Item',
      description: 'A test spec item',
      quantity: 1,
      costRanges: [{ finishLevel: 'standard', minCost: 100, maxCost: 200 }],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  beforeEach(() => {
    mockUseGetEstimate.mockReturnValue({
      estimate: mockEstimate,
      loading: false,
      error: undefined,
      refetch: vi.fn(),
    });

    mockUseListSpecificationItems.mockReturnValue({
      specificationItems: mockSpecificationItems,
      loading: false,
      error: undefined,
      refetch: vi.fn(),
    });

    mockUseSaveEstimate.mockReturnValue([
      vi.fn().mockResolvedValue({ data: { saveEstimate: { id: 'est-456' } } }),
      { loading: false, error: undefined, data: undefined },
    ]);
  });

  it('should render the form inputs', () => {
    const { container } = render(
      <MockProvider>
        <MemoryRouter initialEntries={['/estimates/edit/est-123']}>
          <Routes>
            <Route path="/estimates/edit/:estimateId" element={<EstimateFormPage />} />
          </Routes>
        </MemoryRouter>
      </MockProvider>
    );

    expect(container.querySelector('input[placeholder="e.g., \'My Dream Home Renovation\'"]')).toBeInTheDocument();
    expect(container.querySelector('input[placeholder="e.g., \'Complete overhaul of the kitchen and two bathrooms\'"]')).toBeInTheDocument();
  });

  it('should call saveEstimate on submit', async () => {
    const saveEstimateMock = vi.fn().mockResolvedValue({ data: { saveEstimate: { id: 'est-456' } } });
    mockUseSaveEstimate.mockReturnValue([
      saveEstimateMock,
      { loading: false, error: undefined, data: undefined },
    ]);

    const { container } = render(
      <MockProvider>
        <MemoryRouter initialEntries={['/estimates/edit/est-123']}>
          <Routes>
            <Route path="/estimates/edit/:estimateId" element={<EstimateFormPage />} />
          </Routes>
        </MemoryRouter>
      </MockProvider>
    );

    const nameInput = container.querySelector('input[placeholder="e.g., \'My Dream Home Renovation\'"]') as HTMLInputElement;
    const descriptionInput = container.querySelector('input[placeholder="e.g., \'Complete overhaul of the kitchen and two bathrooms\'"]') as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'Updated Name' } });
    fireEvent.change(descriptionInput, { target: { value: 'Updated Description' } });

    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    fireEvent.click(submitButton);
    
    // Await the resolution of the promise
    await screen.findByText('Live Estimate');

    expect(saveEstimateMock).toHaveBeenCalled();
  });

  it('should add a new item when the add item button is clicked', () => {
    const { container } = render(
      <MockProvider>
        <MemoryRouter initialEntries={['/estimates/edit/est-123']}>
          <Routes>
            <Route path="/estimates/edit/:estimateId" element={<EstimateFormPage />} />
          </Routes>
        </MemoryRouter>
      </MockProvider>
    );

    const addItemButton = container.querySelector('button') as HTMLButtonElement;
    fireEvent.click(addItemButton);

    expect(container.querySelectorAll(`.${styles.itemForm}`).length).toBeGreaterThan(0);
  });
});
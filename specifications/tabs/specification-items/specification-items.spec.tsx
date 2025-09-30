import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import {
  useListSpecificationItems,
  useCreateSpecificationItem,
  useUpdateSpecificationItem,
  useDeleteSpecificationItem,
} from '@doronnahum/specifications.hooks.use-specifications';
import { SpecificationItems } from './specification-items.js';
import styles from './specification-items.module.scss';
import { vi } from 'vitest';

vi.mock('@doronnahum/specifications.hooks.use-specifications', () => ({
  useListSpecificationItems: vi.fn(),
  useCreateSpecificationItem: vi.fn(),
  useUpdateSpecificationItem: vi.fn(),
  useDeleteSpecificationItem: vi.fn(),
}));

describe('SpecificationItems', () => {
  const mockSpecificationItems = [
    { id: '1', name: 'Item 1', description: 'Description 1', quantity: 1, createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
    { id: '2', name: 'Item 2', description: 'Description 2', quantity: 2, createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  ];

  beforeEach(() => {
    (useListSpecificationItems as vi.Mock).mockReturnValue({
      specificationItems: mockSpecificationItems,
      loading: false,
      error: undefined,
      refetch: vi.fn(),
    });
    (useCreateSpecificationItem as vi.Mock).mockReturnValue([vi.fn(), { loading: false }]);
    (useUpdateSpecificationItem as vi.Mock).mockReturnValue([vi.fn(), { loading: false }]);
    (useDeleteSpecificationItem as vi.Mock).mockReturnValue([vi.fn(), { loading: false }]);
  });

  it('renders specification items list', () => {
    const { container } = render(
      <MockProvider>
        <SpecificationItems />
      </MockProvider>
    );

    const itemList = container.querySelectorAll(`.${styles.itemButton}`);
    expect(itemList).toHaveLength(mockSpecificationItems.length);
  });

  it('selects an item when clicked', () => {
    const { container } = render(
      <MockProvider>
        <SpecificationItems />
      </MockProvider>
    );

    const firstItemButton = container.querySelector(`.${styles.itemButton}`) as HTMLButtonElement;
    fireEvent.click(firstItemButton);

    const activeItemButton = container.querySelector(`.${styles.itemButtonActive}`);
    expect(activeItemButton).toBeInTheDocument();
  });

  it('opens the add item form when add item button is clicked', () => {
    render(
      <MockProvider>
        <SpecificationItems />
      </MockProvider>
    );
    const addItemButton = screen.getByRole('button', { name: 'Add Item' });
    fireEvent.click(addItemButton);

    const itemNameInput = screen.getByPlaceholderText('Item Name (e.g., \'Concrete Foundation\')');
    expect(itemNameInput).toBeInTheDocument();
  });
});
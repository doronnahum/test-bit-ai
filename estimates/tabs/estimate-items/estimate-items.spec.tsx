import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockEstimateItems, EstimateItem } from '@doronnahum/estimates.entities.estimate-item';
import { EstimateItems } from './estimate-items.js';
import styles from './estimate-items.module.scss';

describe('EstimateItems', () => {
  it('should render the component with items', () => {
    const items: EstimateItem[] = mockEstimateItems();
    const onAddItem = vi.fn();
    const onEditItem = vi.fn();
    const onRemoveItem = vi.fn();

    const { container } = render(
      <MockProvider>
        <EstimateItems
          items={items}
          onAddItem={onAddItem}
          onEditItem={onEditItem}
          onRemoveItem={onRemoveItem}
        />
      </MockProvider>
    );

    expect(container.querySelector(`.${styles.estimateItems}`)).toBeInTheDocument();
    expect(container.querySelectorAll(`.${styles.itemRow}`).length).toBe(items.length);
  });

  it('should call onAddItem when the "Add Item" button is clicked', () => {
    const onAddItem = vi.fn();
    const onEditItem = vi.fn();
    const onRemoveItem = vi.fn();

    const { container } = render(
      <MockProvider>
        <EstimateItems
          items={[]}
          onAddItem={onAddItem}
          onEditItem={onEditItem}
          onRemoveItem={onRemoveItem}
        />
      </MockProvider>
    );

    const addItemButton = container.querySelector('button');
    fireEvent.click(addItemButton as HTMLButtonElement);
    expect(onAddItem).toHaveBeenCalled();
  });

  it('should call onRemoveItem when the remove button is clicked', () => {
    const items: EstimateItem[] = mockEstimateItems();
    const onAddItem = vi.fn();
    const onEditItem = vi.fn();
    const onRemoveItem = vi.fn();

    const { container } = render(
      <MockProvider>
        <EstimateItems
          items={items}
          onAddItem={onAddItem}
          onEditItem={onEditItem}
          onRemoveItem={onRemoveItem}
        />
      </MockProvider>
    );

    const removeItemButton = container.querySelector(`[aria-label="Remove ${items[0].name}"]`);
    fireEvent.click(removeItemButton as HTMLButtonElement);
    expect(onRemoveItem).toHaveBeenCalledWith(items[0].id);
  });
});
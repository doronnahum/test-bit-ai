import React, { useState } from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { mockEstimateItems, EstimateItem } from '@doronnahum/estimates.entities.estimate-item';
import { EstimateItems } from './estimate-items.js';

const CompositionWrapper = ({ children }: { children: React.ReactNode }) => (
  <div style={{ padding: 'var(--spacing-large)', backgroundColor: 'var(--colors-surface-background)', minHeight: '100vh' }}>
    {children}
  </div>
);

export const BasicEstimateItems = () => {
  const [items, setItems] = useState<EstimateItem[]>(mockEstimateItems());

  const handleAddItem = () => {
    // eslint-disable-next-line no-alert
    alert('"Add Item" button clicked. In a real app, this would open a form or modal.');
  };

  const handleEditItem = (id: string) => {
    // eslint-disable-next-line no-alert
    alert(`Editing item with ID: ${id}`);
  };

  const handleRemoveItem = (id: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  };

  return (
    <DoronnahumTheme>
      <CompositionWrapper>
        <EstimateItems
          items={items}
          onAddItem={handleAddItem}
          onEditItem={handleEditItem}
          onRemoveItem={handleRemoveItem}
        />
      </CompositionWrapper>
    </DoronnahumTheme>
  );
};

export const EmptyEstimateItemsList = () => {
  const [items, setItems] = useState<EstimateItem[]>([]);

  const handleAddItem = () => {
    // eslint-disable-next-line no-alert
    alert('Adding the first item!');
    const newItems = mockEstimateItems();
    if (newItems.length > 0) {
      setItems([newItems[0]]);
    }
  };

  const handleEditItem = (id: string) => {
    // eslint-disable-next-line no-alert
    alert(`Editing item with ID: ${id}`);
  };

  const handleRemoveItem = (id: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  };
  
  return (
    <DoronnahumTheme>
      <CompositionWrapper>
        <EstimateItems
          items={items}
          onAddItem={handleAddItem}
          onEditItem={handleEditItem}
          onRemoveItem={handleRemoveItem}
        />
      </CompositionWrapper>
    </DoronnahumTheme>
  );
};

export const SingleItemInEstimate = () => {
    const initialItems = mockEstimateItems();
    const [items, setItems] = useState<EstimateItem[]>(initialItems.length > 1 ? [initialItems[1]] : []);
  
    const handleAddItem = () => {
      // eslint-disable-next-line no-alert
      alert('"Add Item" button clicked.');
    };
  
    const handleEditItem = (id: string) => {
      // eslint-disable-next-line no-alert
      alert(`Editing item with ID: ${id}`);
    };
  
    const handleRemoveItem = (id: string) => {
      setItems((currentItems) => currentItems.filter((item) => item.id !== id));
    };
  
    return (
      <DoronnahumTheme>
        <CompositionWrapper>
          <EstimateItems
            items={items}
            onAddItem={handleAddItem}
            onEditItem={handleEditItem}
            onRemoveItem={handleRemoveItem}
          />
        </CompositionWrapper>
      </DoronnahumTheme>
    );
};
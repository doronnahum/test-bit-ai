import React from 'react';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import { Heading } from '@doronnahum/design.typography.heading';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import type { EstimateItem } from '@doronnahum/estimates.entities.estimate-item';
import { EditIcon } from './edit-icon.js';
import { TrashIcon } from './trash-icon.js';
import styles from './estimate-items.module.scss';

export type EstimateItemsProps = {
  /**
   * An array of estimate items to display.
   */
  items?: EstimateItem[];
  /**
   * Callback function triggered when the "Add Item" button is clicked.
   */
  onAddItem: () => void;
  /**
   * Callback function to edit an item.
   * @param id The ID of the item to edit.
   */
  onEditItem: (id: string) => void;
  /**
   * Callback function to remove an item.
   * @param id The ID of the item to remove.
   */
  onRemoveItem: (id: string) => void;
  /**
   * Optional class name for custom styling.
   */
  className?: string;
  /**
   * Optional inline styles.
   */
  style?: React.CSSProperties;
};

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('he-IL', {
    style: 'currency',
    currency: 'ILS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const capitalize = (s: string): string => {
  if (typeof s !== 'string' || s.length === 0) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/**
 * A component to display and manage a list of estimate items.
 * It allows for adding, editing, and removing items from the estimate.
 */
export function EstimateItems({
  items = [],
  onAddItem,
  onEditItem,
  onRemoveItem,
  className,
  style,
}: EstimateItemsProps): React.JSX.Element {
  const handleEdit = (id: string) => {
    onEditItem(id);
  };

  const handleRemove = (id: string) => {
    onRemoveItem(id);
  };

  return (
    <div className={classNames(styles.estimateItems, className)} style={style}>
      <header className={styles.header}>
        <Heading level={3}>Estimate Items</Heading>
        <Button onClick={onAddItem} appearance="primary">
          Add Item
        </Button>
      </header>

      {items.length > 0 ? (
        <div className={styles.itemsContainer}>
          <div className={styles.tableHeader}>
            <Paragraph>Item</Paragraph>
            <Paragraph>Quantity</Paragraph>
            <Paragraph>Unit</Paragraph>
            <Paragraph>Finish Level</Paragraph>
            <Paragraph>Cost</Paragraph>
            <Paragraph>Actions</Paragraph>
          </div>
          {items.map((item) => (
            <div key={item.id} className={styles.itemRow}>
              <div className={styles.itemName}>
                <Paragraph className={styles.mobileLabel}>Item</Paragraph>
                <Paragraph>{item.name}</Paragraph>
                <Paragraph className={styles.itemDescription}>{item.description}</Paragraph>
              </div>
              <div>
                <Paragraph className={styles.mobileLabel}>Quantity</Paragraph>
                <Paragraph>{item.quantity}</Paragraph>
              </div>
              <div>
                <Paragraph className={styles.mobileLabel}>Unit</Paragraph>
                <Paragraph>{item.unit}</Paragraph>
              </div>
              <div>
                <Paragraph className={styles.mobileLabel}>Finish Level</Paragraph>
                <Paragraph>{capitalize(item.finishLevel)}</Paragraph>
              </div>
              <div>
                <Paragraph className={styles.mobileLabel}>Cost</Paragraph>
                <Paragraph>{formatCurrency(item.cost)}</Paragraph>
              </div>
              <div className={styles.actions}>
                <Paragraph className={styles.mobileLabel}>Actions</Paragraph>
                <button
                  type="button"
                  onClick={() => handleEdit(item.id)}
                  className={styles.actionButton}
                  aria-label={`Edit ${item.name}`}
                >
                  <EditIcon width={18} height={18} />
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  className={styles.actionButton}
                  aria-label={`Remove ${item.name}`}
                >
                  <TrashIcon width={18} height={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <Heading level={4}>No items yet</Heading>
          <Paragraph>
            There are no items in this estimate. Start building your estimate by adding the first item.
          </Paragraph>
          <Button onClick={onAddItem} appearance="secondary">
            Add First Item
          </Button>
        </div>
      )}
    </div>
  );
}
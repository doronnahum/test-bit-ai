import React from 'react';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import type { Estimate } from '@doronnahum/estimates.entities.estimate';
import { useSaveEstimate } from '@doronnahum/estimates.hooks.use-estimates';
import styles from './add-to-estimate-action.module.scss';

export type AddToEstimateActionProps = {
  /**
   * The current estimate to which the item will be added.
   */
  estimate: Estimate;

  /**
   * The specification item ID to add to the estimate.
   */
  specificationItemId: string;

  /**
   * The selected finish level for the item.
   */
  finishLevel: string;

  /**
   * The quantity of the item.
   * @default 1
   */
  quantity?: number;

  /**
   * The text label for the button.
   * @default 'Add to Estimate'
   */
  label?: string;

  /**
   * A callback function that is invoked when the item is successfully added.
   */
  onSuccess?: () => void;

  /**
   * A callback function that is invoked when an error occurs.
   */
  onError?: (error: Error) => void;

  /**
   * Optional class name for custom styling.
   */
  className?: string;

  /**
   * Optional inline styles for the root element.
   */
  style?: React.CSSProperties;
};

export function AddToEstimateAction({
  estimate,
  specificationItemId,
  finishLevel,
  quantity = 1,
  label = 'Add to Estimate',
  onSuccess,
  onError,
  className,
  style,
}: AddToEstimateActionProps) {
  const [saveEstimate, { loading, error }] = useSaveEstimate();

  React.useEffect(() => {
    if (error && onError) {
      onError(error);
    }
  }, [error, onError]);

  const handleAddItem = async () => {
    const existingItems = estimate.items.map((item) => ({
      specificationItemId: item.specificationItemId,
      finishLevel: item.finishLevel,
      quantity: item.quantity,
      cost: item.cost,
    }));

    // A simple cost calculation for the new item, in a real scenario this would be more complex.
    const newCost = Math.random() * 1000 * quantity;

    const updatedItems = [
      ...existingItems,
      { specificationItemId, finishLevel, quantity, cost: newCost },
    ];

    try {
      const result = await saveEstimate({
        id: estimate.id,
        name: estimate.name,
        description: estimate.description,
        items: updatedItems,
      });

      if (result.data && !result.errors) {
        onSuccess?.();
      } else if (result.errors) {
        onError?.(new Error(result.errors.map(e => e.message).join(', ')));
      }
    } catch (e) {
      if (e instanceof Error) {
        onError?.(e);
      }
      console.error('Failed to execute save estimate mutation:', e);
    }
  };

  return (
    <Button
      onClick={handleAddItem}
      disabled={loading}
      appearance="primary"
      className={classNames(styles.addToEstimateAction, className)}
      style={style}
    >
      {loading ? 'Adding...' : label}
    </Button>
  );
}
import type { SpecificationItem } from '@doronnahum/specifications.hooks.use-specifications';

/**
 * Represents a single item within the estimate form.
 * It holds the selected specification item, quantity, and finish level for client-side cost calculation and state management.
 */
export type EstimateItemFormType = {
  /**
   * A unique identifier for the form item, used for React keys during rendering.
   */
  id: string;
  /**
   * The full specification item object selected by the user.
   * This is optional as an item might be newly added and not yet have a selection.
   */
  specItem?: SpecificationItem;
  /**
   * The quantity for this item.
   */
  quantity: number;
  /**
   * The selected finish level for this item (e.g., 'standard', 'premium').
   */
  finishLevel: string;
};
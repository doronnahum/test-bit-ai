import type { PlainEstimateItem } from '@doronnahum/estimates.entities.estimate';

/**
 * Options for saving (creating or updating) an estimate.
 */
export type SaveEstimateOptions = {
  /**
   * The unique identifier of the estimate. If not provided, a new estimate will be created.
   */
  id?: string;
  /**
   * The name of the estimate.
   */
  name: string;
  /**
   * A detailed description of the estimate.
   */
  description: string;
  /**
   * An array of items included in the estimate.
   */
  items: PlainEstimateItem[];
};
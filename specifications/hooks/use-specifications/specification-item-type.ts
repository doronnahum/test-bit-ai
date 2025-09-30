import { CostRange } from './cost-range-type.js';

/**
 * Represents a single item within a specification.
 */
export type SpecificationItem = {
  /**
   * Unique identifier for the specification item.
   */
  id: string;

  /**
   * The name of the specification item.
   */
  name: string;

  /**
   * A detailed description of the item.
   */
  description: string;

  /**
   * The quantity of the item.
   */
  quantity: number;

  /**
   * An array of possible cost ranges based on finish level.
   */
  costRanges?: CostRange[];

  /**
   * The ISO string representation of the creation date.
   */
  createdAt: string;

  /**
   * The ISO string representation of the last update date.
   */
  updatedAt: string;
};
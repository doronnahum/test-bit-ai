import { EstimateItem, PlainEstimateItem } from './estimate-item-type.js';

/**
 * A plain object representation of an estimate.
 * This is used for serialization and transfer between client and server.
 */
export type PlainEstimate = {
  /**
   * Unique identifier for the estimate.
   */
  id: string;

  /**
   * Name of the estimate.
   */
  name: string;

  /**
   * Detailed description of the estimate.
   */
  description: string;

  /**
   * An array of items included in the estimate.
   */
  items: PlainEstimateItem[];

  /**
   * The total calculated cost of all items in the estimate.
   */
  totalCost: number;

  /**
   * The ISO string representation of the creation date.
   */
  createdAt: string;

  /**
   * The ISO string representation of the last update date.
   */
  updatedAt: string;
};

/**
 * Represents a cost estimate for a project.
 * It encapsulates all the details, items, and costs associated with an estimate.
 */
export class Estimate {
  constructor(
    /**
     * Unique identifier for the estimate.
     */
    readonly id: string,

    /**
     * Name of the estimate.
     */
    readonly name: string,

    /**
     * Detailed description of the estimate.
     */
    readonly description: string,

    /**
     * An array of items included in the estimate.
     */
    readonly items: EstimateItem[],

    /**
     * The total calculated cost of all items in the estimate.
     */
    readonly totalCost: number,

    /**
     * The creation date.
     */
    readonly createdAt: Date,

    /**
     * The last update date.
     */
    readonly updatedAt: Date
  ) {}

  /**
   * Serializes the estimate into a plain object.
   * The dates are converted to ISO string format.
   * @returns A plain object representation of the estimate.
   */
  toObject(): PlainEstimate {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      items: this.items.map((item) => item.toObject()),
      totalCost: this.totalCost,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }

  /**
   * Creates an Estimate instance from a plain object.
   * String dates are converted to Date objects.
   * @param plainEstimate A plain object representation of an estimate.
   * @returns An instance of Estimate.
   */
  static from(plainEstimate: PlainEstimate): Estimate {
    const {
      id,
      name = '',
      description = '',
      items = [],
      totalCost = 0,
      createdAt,
      updatedAt,
    } = plainEstimate;

    return new Estimate(
      id,
      name,
      description,
      items.map(EstimateItem.from),
      totalCost,
      new Date(createdAt),
      new Date(updatedAt)
    );
  }
}
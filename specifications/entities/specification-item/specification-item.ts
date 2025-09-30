import { CostRange, PlainCostRange } from './cost-range.js';

/**
 * Plain object representation of a specification item.
 */
export type PlainSpecificationItem = {
  /**
   * Unique identifier for the specification item.
   */
  id: string;

  /**
   * Name of the specification item.
   */
  name: string;

  /**
   * Detailed description of the specification item.
   */
  description: string;

  /**
   * The quantity of the item.
   */
  quantity: number;

  /**
   * An array of cost ranges for different finish levels.
   */
  costRanges?: PlainCostRange[];

  /**
   * ISO string for the creation date of the item.
   */
  createdAt: string;

  /**
   * ISO string for the last update date of the item.
   */
  updatedAt: string;
};

/**
 * Represents a single item in a specification, detailing its properties and costs.
 */
export class SpecificationItem {
  constructor(
    /**
     * Unique identifier for the specification item.
     */
    readonly id: string,

    /**
     * Name of the specification item.
     */
    readonly name: string,

    /**
     * Detailed description of the specification item.
     */
    readonly description: string,

    /**
     * The quantity of the item.
     */
    readonly quantity: number,

    /**
     * An array of cost ranges for different finish levels.
     */
    readonly costRanges: CostRange[],

    /**
     * The creation date of the item.
     */
    readonly createdAt: Date,

    /**
     * The last update date of the item.
     */
    readonly updatedAt: Date
  ) {}

  /**
   * Serializes the SpecificationItem instance into a plain object.
   * @returns A plain object representation of the specification item.
   */
  toObject(): PlainSpecificationItem {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      quantity: this.quantity,
      costRanges: this.costRanges.map((cr) => cr.toObject()),
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }

  /**
   * Creates a SpecificationItem instance from a plain object.
   * @param plainItem - The plain object to deserialize.
   * @returns A new SpecificationItem instance.
   */
  static from(plainItem: PlainSpecificationItem): SpecificationItem {
    const {
      id,
      name,
      description,
      quantity,
      costRanges = [],
      createdAt,
      updatedAt,
    } = plainItem;
    
    return new SpecificationItem(
      id,
      name,
      description,
      quantity,
      costRanges.map(CostRange.from),
      new Date(createdAt),
      new Date(updatedAt)
    );
  }
}
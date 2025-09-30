/**
 * Plain object representation of a cost range.
 */
export type PlainCostRange = {
  /**
   * The finish level associated with the cost range.
   * e.g., economical, standard, quality, premium.
   */
  finishLevel: string;

  /**
   * The minimum cost for this finish level.
   */
  minCost: number;

  /**
   * The maximum cost for this finish level.
   */
  maxCost: number;
};

/**
 * Represents a cost range for a specific finish level of a specification item.
 */
export class CostRange {
  constructor(
    /**
     * The finish level associated with the cost range.
     * e.g., economical, standard, quality, premium.
     */
    readonly finishLevel: string,

    /**
     * The minimum cost for this finish level.
     */
    readonly minCost: number,

    /**
     * The maximum cost for this finish level.
     */
    readonly maxCost: number
  ) {}

  /**
   * Serializes the CostRange instance into a plain object.
   * @returns A plain object representation.
   */
  toObject(): PlainCostRange {
    return {
      finishLevel: this.finishLevel,
      minCost: this.minCost,
      maxCost: this.maxCost,
    };
  }

  /**
   * Creates a CostRange instance from a plain object.
   * @param plainCostRange - The plain object to deserialize.
   * @returns A new CostRange instance.
   */
  static from(plainCostRange: PlainCostRange): CostRange {
    return new CostRange(
      plainCostRange.finishLevel,
      plainCostRange.minCost,
      plainCostRange.maxCost
    );
  }
}
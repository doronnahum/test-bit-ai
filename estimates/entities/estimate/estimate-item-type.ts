/**
 * A plain object representation of an estimate item.
 */
export type PlainEstimateItem = {
  /**
   * The ID of the specification item.
   */
  specificationItemId: string;

  /**
   * The selected finish level for the item.
   */
  finishLevel: string;

  /**
   * The quantity of the item.
   */
  quantity: number;

  /**
   * The calculated cost for this item.
   */
  cost: number;
};

/**
 * Represents a single item within an estimate.
 */
export class EstimateItem {
  constructor(
    /**
     * The ID of the specification item.
     */
    readonly specificationItemId: string,

    /**
     * The selected finish level for the item.
     */
    readonly finishLevel: string,

    /**
     * The quantity of the item.
     */
    readonly quantity: number,

    /**
     * The calculated cost for this item.
     */
    readonly cost: number
  ) {}

  /**
   * Serializes the estimate item into a plain object.
   * @returns A plain object representation of the estimate item.
   */
  toObject(): PlainEstimateItem {
    return {
      specificationItemId: this.specificationItemId,
      finishLevel: this.finishLevel,
      quantity: this.quantity,
      cost: this.cost,
    };
  }

  /**
   * Creates an EstimateItem instance from a plain object.
   * @param plainEstimateItem A plain object representation of an estimate item.
   * @returns An instance of EstimateItem.
   */
  static from(plainEstimateItem: PlainEstimateItem): EstimateItem {
    const { specificationItemId, finishLevel, quantity, cost } = plainEstimateItem;
    return new EstimateItem(specificationItemId, finishLevel, quantity, cost);
  }
}
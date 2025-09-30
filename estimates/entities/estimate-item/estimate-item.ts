import type { CostRange } from './cost-range-type.js';
import type { FinishLevel } from './finish-level-type.js';

/**
 * Plain object representation of an EstimateItem.
 * This is used for serialization and deserialization.
 */
export type PlainEstimateItem = {
  /**
   * A unique identifier for this specific item instance.
   */
  id: string;

  /**
   * ID of the corresponding specification item.
   */
  specificationItemId: string;

  /**
   * Name of the estimate item.
   */
  name: string;

  /**
   * Description of the estimate item.
   */
  description: string;

  /**
   * The quantity of the item.
   */
  quantity: number;

  /**
   * The unit of measurement for the quantity. e.g., "sqm", "pcs".
   */
  unit: string;

  /**
   * The chosen finish level for the item.
   */
  finishLevel: FinishLevel;

  /**
   * The cost range per unit for the chosen finish level.
   */
  costRange: CostRange;

  /**
   * The total calculated cost for this item (quantity * cost per unit).
   */
  cost: number;
};

/**
 * Represents an item within an estimate, with specific details
 * like quantity, finish level, and calculated cost.
 */
export class EstimateItem {
  constructor(
    /**
     * A unique identifier for this specific item instance.
     */
    readonly id: string,

    /**
     * ID of the corresponding specification item.
     */
    readonly specificationItemId: string,

    /**
     * Name of the estimate item.
     */
    readonly name: string,

    /**
     * Description of the estimate item.
     */
    readonly description: string,

    /**
     * The quantity of the item.
     */
    readonly quantity: number,

    /**
     * The unit of measurement for the quantity. e.g., "sqm", "pcs".
     */
    readonly unit: string,

    /**
     * The chosen finish level for the item.
     */
    readonly finishLevel: FinishLevel,

    /**
     * The cost range per unit for the chosen finish level.
     */
    readonly costRange: CostRange,

    /**
     * The total calculated cost for this item (quantity * cost per unit).
     */
    readonly cost: number
  ) {}

  /**
   * Serializes the EstimateItem entity into a plain object.
   * @returns A plain object representation of the estimate item.
   */
  toObject(): PlainEstimateItem {
    return {
      id: this.id,
      specificationItemId: this.specificationItemId,
      name: this.name,
      description: this.description,
      quantity: this.quantity,
      unit: this.unit,
      finishLevel: this.finishLevel,
      costRange: this.costRange,
      cost: this.cost,
    };
  }

  /**
   * Creates an EstimateItem instance from a plain object.
   * Provides default values for properties to ensure safe construction.
   * @param plainItem - The plain object to deserialize from.
   * @returns A new instance of EstimateItem.
   */
  static from(plainItem: PlainEstimateItem): EstimateItem {
    const {
      id = '',
      specificationItemId = '',
      name = '',
      description = '',
      quantity = 0,
      unit = '',
      finishLevel = 'standard',
      costRange = { min: 0, max: 0 },
      cost = 0,
    } = plainItem;
    
    return new EstimateItem(
      id,
      specificationItemId,
      name,
      description,
      quantity,
      unit,
      finishLevel,
      costRange,
      cost
    );
  }
}
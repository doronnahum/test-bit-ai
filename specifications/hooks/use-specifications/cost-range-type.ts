/**
 * Represents a cost range for a specification item based on finish level.
 */
export type CostRange = {
  /**
   * The level of finish quality.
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
 * Input type for creating or updating a cost range.
 */
export type CostRangeInput = {
  /**
   * The level of finish quality.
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
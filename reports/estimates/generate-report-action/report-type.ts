/**
 * Represents a report entity, providing a structured format for various report types.
 */
export type Report = {
  /**
   * The unique identifier for the report.
   */
  id: string;

  /**
   * The name or title of the report.
   */
  name?: string;

  /**
   * The type of the report, such as 'CostEstimate', 'Specification', or 'Explanatory'.
   */
  type?: string;

  /**
   * The main data payload of the report, which can be any JSON-serializable object.
   */
  data?: any;

  /**
   * The ISO string representation of the report's creation date.
   */
  createdAt?: string;

  /**
   * The ISO string representation of the last time the report was updated.
   */
  updatedAt?: string;
};
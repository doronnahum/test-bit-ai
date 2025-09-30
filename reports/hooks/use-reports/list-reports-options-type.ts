/**
 * Defines the options for listing reports, including pagination and filtering.
 */
export type ListReportsOptions = {
  /**
   * The number of reports to skip for pagination.
   */
  offset?: number;
  /**
   * The maximum number of reports to return.
   */
  limit?: number;
  /**
   * A search string to filter reports by name or other criteria.
   */
  search?: string;
  /**
   * A string to filter reports by their type.
   */
  type?: string;
};
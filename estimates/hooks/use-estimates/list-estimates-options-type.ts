/**
 * Options for listing estimates, including pagination and search.
 */
export type ListEstimatesOptions = {
  /**
   * The number of estimates to skip for pagination.
   */
  offset?: number;
  /**
   * The maximum number of estimates to return.
   */
  limit?: number;
  /**
   * A search string to filter estimates by name or description.
   */
  search?: string;
};
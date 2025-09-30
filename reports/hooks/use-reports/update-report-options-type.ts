/**
 * Defines the options for updating a report.
 */
export type UpdateReportOptions = {
  /**
   * The ID of the report to update.
   */
  id: string;
  /**
   * The new name for the report.
   */
  name?: string;
  /**
   * The new data payload for the report. Can be any JSON-serializable object.
   */
  data?: any;
};
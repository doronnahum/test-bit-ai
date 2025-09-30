/**
 * Represents a section within a report.
 */
export type ReportSection = {
  /**
   * The title of the section.
   */
  title: string;

  /**
   * The content of the section.
   * Can be a string or a more complex object.
   */
  content: any;
};
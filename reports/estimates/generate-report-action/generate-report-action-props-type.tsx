import type { CSSProperties } from 'react';
import type { Report } from './report-type.js';

/**
 * Defines the properties for the GenerateReportAction component.
 */
export type GenerateReportActionProps = {
  /**
   * The unique identifier of the estimate from which to generate the report.
   */
  estimateId: string;

  /**
   * A label for the action button.
   * @default "Generate Report"
   */
  label?: string;

  /**
   * Callback function executed when the report is successfully generated.
   * It receives the newly created report object.
   */
  onReportGenerated?: (report: Report) => void;
  
  /**
   * Callback function executed if an error occurs during report generation.
   */
  onError?: (error: Error) => void;

  /**
   * Additional class name for custom styling.
   */
  className?: string;

  /**
   * Inline styles for the component's root element.
   */
  style?: CSSProperties;
};
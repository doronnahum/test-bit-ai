import type { ReportSection } from './report-section-type.js';
import type { ReportType } from './report-type-type.js';

/**
 * Plain object representation of the data payload within a Report.
 */
export type PlainReportData = {
  /**
   * A description of the report.
   */
  description?: string;

  /**
   * The ID of the related specification, if any.
   */
  specificationId?: string;

  /**
   * The ID of the related estimate, if any.
   */
  estimateId?: string;

  /**
   * An array of sections that make up the report content.
   */
  sections?: ReportSection[];
};

/**
 * Plain object representation of a Report, conforming to the GraphQL schema.
 */
export type PlainReport = {
  /**
   * A unique identifier for the report.
   */
  id: string;

  /**
   * The name of the report.
   */
  name: string;

  /**
   * The type of the report.
   */
  type: ReportType;
  
  /**
   * The creation date of the report in ISO format.
   */
  createdAt: string;
  
  /**
   * The last modification date of the report in ISO format.
   */
  updatedAt: string;

  /**
   * The nested data payload of the report.
   */
  data?: PlainReportData;
};

/**
 * A data entity for a report.
 * Provides methods for serialization and deserialization.
 */
export class Report {
  constructor(
    /**
     * A unique identifier for the report.
     */
    public readonly id: string,

    /**
     * The name of the report.
     */
    public readonly name: string,

    /**
     * The type of the report.
     */
    public readonly type: ReportType,

    /**
     * The creation date of the report in ISO format.
     */
    public readonly createdAt: string,

    /**
     * The last modification date of the report in ISO format.
     */
    public readonly updatedAt: string,

    /**
     * An array of sections that make up the report content.
     */
    public readonly sections: ReportSection[] = [],

    /**
     * A description of the report.
     */
    public readonly description?: string,

    /**
     * The ID of the related specification, if any.
     */
    public readonly specificationId?: string,

    /**
     * The ID of the related estimate, if any.
     */
    public readonly estimateId?: string
  ) {}

  /**
   * Serializes the Report entity into a plain object that conforms to the GraphQL `Report` type.
   */
  toObject(): PlainReport {
    return {
      id: this.id,
      name: this.name,
      type: this.type,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      data: {
        description: this.description,
        specificationId: this.specificationId,
        estimateId: this.estimateId,
        sections: this.sections,
      },
    };
  }

  /**
   * Creates a Report instance from a plain object representation.
   * This is useful for deserializing data from an API response.
   * @param plainReport - The plain object to create the report from.
   */
  static from(plainReport: PlainReport): Report {
    const { id, name, type, createdAt, updatedAt, data = {} } = plainReport;
    const {
      description,
      specificationId,
      estimateId,
      sections = [],
    } = data;
    return new Report(
      id,
      name,
      type,
      createdAt,
      updatedAt,
      sections,
      description,
      specificationId,
      estimateId
    );
  }
}
import { v4 as uuid } from 'uuid';
import type { ReportSectionType } from './report-section-type.js';

/**
 * Plain object representation of a ReportSection.
 */
export type PlainReportSection = {
  /**
   * unique identifier of the section.
   */
  id: string;

  /**
   * title of the section.
   */
  title: string;

  /**
   * content of the section. The structure depends on the section type.
   */
  content: unknown;

  /**
   * type of the section.
   */
  type: ReportSectionType;
};

export class ReportSection {
  constructor(
    /**
     * title of the section.
     */
    readonly title: string,

    /**
     * content of the section.
     * The structure depends on the section type.
     */
    readonly content: unknown,

    /**
     * type of the section.
     */
    readonly type: ReportSectionType,

    /**
     * unique identifier of the section.
     */
    readonly id: string = uuid()
  ) {}

  /**
   * serializes a ReportSection into a plain object.
   */
  toObject(): PlainReportSection {
    return {
      id: this.id,
      title: this.title,
      content: this.content,
      type: this.type,
    };
  }

  /**
   * creates a ReportSection object from a
   * plain object.
   */
  static from(plainReportSection: PlainReportSection): ReportSection {
    const { id, title, content, type } = plainReportSection;
    return new ReportSection(
      title,
      content,
      type,
      id
    );
  }
}
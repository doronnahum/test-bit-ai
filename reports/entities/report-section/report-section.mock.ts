import { ReportSection, PlainReportSection } from './report-section.js';

/**
 * Creates a mock report section.
 * @param overrides - Partial properties to override the default mock.
 * @returns A mock ReportSection instance.
 */
export function mockReportSection(overrides?: Partial<PlainReportSection>): ReportSection {
  const defaultSection: PlainReportSection = {
    id: 'section-spec-1',
    title: 'Work Specification',
    content: [
      { item: 'Foundation', quantity: 1, unit: 'lot' },
      { item: 'Framing', quantity: 200, unit: 'sqm' },
    ],
    type: 'SPECIFICATION_LIST',
  };

  return ReportSection.from({ ...defaultSection, ...overrides });
}

/**
 * Creates a list of mock report sections.
 * @returns An array of mock ReportSection instances.
 */
export function mockReportSections(): ReportSection[] {
  return [
    mockReportSection(),
    mockReportSection({
      id: 'section-cost-1',
      title: 'Cost Estimate',
      content: [
        { category: 'Shell', cost: 150000 },
        { category: 'Finishes', cost: 120000 },
      ],
      type: 'COST_ESTIMATE',
    }),
    mockReportSection({
      id: 'section-expl-1',
      title: 'Explanatory Report',
      content: 'This report outlines the assumptions and decisions made during the planning phase. Market rates are based on Q1 2024 data.',
      type: 'EXPLANATORY_REPORT',
    }),
  ];
}
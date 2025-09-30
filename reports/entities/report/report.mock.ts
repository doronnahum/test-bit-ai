import { v4 as uuidv4 } from 'uuid';
import { Report } from './report.js';
import type { PlainReport } from './report.js';

const now = new Date().toISOString();

/**
 * An array of plain report objects for mocking purposes.
 */
export const mockPlainReports: PlainReport[] = [
  {
    id: uuidv4(),
    name: 'Initial Specification Report',
    type: 'SPECIFICATION',
    createdAt: now,
    updatedAt: now,
    data: {
      description: 'A detailed work specification report for the new project.',
      specificationId: uuidv4(),
      sections: [
        { title: 'Foundation', content: 'Details about foundation work.' },
        { title: 'Framing', content: 'Details about the structural frame.' },
      ],
    },
  },
  {
    id: uuidv4(),
    name: 'Q2 Cost Estimate',
    type: 'COST_ESTIMATE',
    createdAt: now,
    updatedAt: now,
    data: {
      description: 'Cost estimate based on the standard finishing level.',
      estimateId: uuidv4(),
      sections: [
        { title: 'Cost Breakdown', content: { 'Labor': 100000, 'Materials': 150000 } },
        { title: 'Summary', content: 'Total estimated cost is 250000.' },
      ],
    },
  },
  {
    id: uuidv4(),
    name: 'Explanatory Report for Client',
    type: 'EXPLANATORY',
    createdAt: now,
    updatedAt: now,
    data: {
      description: 'A comprehensive report explaining assumptions and decisions.',
      specificationId: uuidv4(),
      estimateId: uuidv4(),
      sections: [
        { title: 'Introduction', content: 'This report outlines the key decisions.' },
        { title: 'Assumptions', content: 'Lists all assumptions made during planning.' },
      ],
    },
  },
];

/**
 * Creates a mock report instance. Allows for overriding default mock properties,
 * including nested properties within the `data` object.
 * @param override - Partial plain report object to override default mock properties.
 * @returns A Report class instance.
 */
export function createReport(override?: Partial<PlainReport>): Report {
  const baseMock = mockPlainReports[0];
  const mergedData: PlainReport = {
    ...baseMock,
    ...override,
    data: {
      ...baseMock.data,
      ...override?.data,
    },
  };
  return Report.from(mergedData);
}

/**
 * Provides an array of mock Report instances.
 * @returns An array of Report class instances.
 */
export function mockReportInstances(): Report[] {
  return mockPlainReports.map(Report.from);
}
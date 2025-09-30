import { Report } from './report.js';
import { mockPlainReports } from './report.mock.js';

describe('Report', () => {
  it('should create a Report instance from a plain object', () => {
    const plainReport = mockPlainReports[0];
    const report = Report.from(plainReport);
    expect(report).toBeInstanceOf(Report);
    expect(report.id).toBe(plainReport.id);
  });

  it('should serialize a Report instance into a plain object', () => {
    const plainReport = mockPlainReports[0];
    const report = Report.from(plainReport);
    const serializedReport = report.toObject();
    expect(serializedReport).toEqual(plainReport);
  });

  it('should handle missing data properties when creating a Report instance', () => {
    const plainReport = {
      id: '123',
      name: 'Test Report',
      type: 'SPECIFICATION',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const report = Report.from(plainReport as any);
    expect(report.description).toBeUndefined();
    expect(report.specificationId).toBeUndefined();
    expect(report.estimateId).toBeUndefined();
    expect(report.sections).toEqual([]);
  });
});
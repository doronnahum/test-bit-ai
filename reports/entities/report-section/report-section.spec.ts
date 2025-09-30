import { ReportSection } from './report-section.js';
import { ReportSectionType } from './report-section-type.js';

describe('ReportSection', () => {
  it('should create a ReportSection instance', () => {
    const section = new ReportSection(
      'Test Section',
      'Test Content',
      'EXPLANATORY_REPORT'
    );
    expect(section).toBeInstanceOf(ReportSection);
  });

  it('should serialize a ReportSection to an object', () => {
    const section = new ReportSection(
      'Test Section',
      'Test Content',
      'EXPLANATORY_REPORT',
      'test-id'
    );
    const sectionObject = section.toObject();
    expect(sectionObject).toEqual({
      id: 'test-id',
      title: 'Test Section',
      content: 'Test Content',
      type: 'EXPLANATORY_REPORT',
    });
  });

  it('should create a ReportSection from a plain object', () => {
    const plainSection = {
      id: 'test-id',
      title: 'Test Section',
      content: 'Test Content',
      type: 'EXPLANATORY_REPORT' as ReportSectionType,
    };
    const section = ReportSection.from(plainSection);
    expect(section).toBeInstanceOf(ReportSection);
    expect(section.id).toBe('test-id');
    expect(section.title).toBe('Test Section');
    expect(section.content).toBe('Test Content');
    expect(section.type).toBe('EXPLANATORY_REPORT');
  });
});
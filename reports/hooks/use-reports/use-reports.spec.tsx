import { renderHook, act } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { createReport, mockPlainReports } from '@doronnahum/reports.entities.report';
import { useReports } from './use-reports.js';
import { useReport } from './use-report.js';
import { useUpdateReport } from './use-update-report.js';
import { useDeleteReport } from './use-delete-report.js';
import { useGenerateCostEstimateReport } from './use-generate-cost-estimate-report.js';
import { useGenerateExplanatoryReport } from './use-generate-explanatory-report.js';
import { useGenerateSpecificationReport } from './use-generate-specification-report.js';

describe('useReports', () => {
  it('should return reports from mock data', () => {
    const { result } = renderHook(() => useReports({}, { mockData: mockPlainReports }), {
      wrapper: MockProvider,
    });

    expect(result.current.reports).toBeDefined();
    expect(result.current.reports?.length).toBe(mockPlainReports.length);
  });
});

describe('useReport', () => {
  it('should return a report from mock data', () => {
    const mockReport = mockPlainReports[0];
    const { result } = renderHook(() => useReport({ id: mockReport.id }, { mockData: mockReport }), {
      wrapper: MockProvider,
    });

    expect(result.current.report).toBeDefined();
    expect(result.current.report?.id).toBe(mockReport.id);
  });
});

describe('useUpdateReport', () => {
  it('should call updateReport mutation', async () => {
    const { result } = renderHook(() => useUpdateReport(), {
      wrapper: MockProvider,
    });

    const updateReport = result.current[0];
    expect(updateReport).toBeInstanceOf(Function);
  });
});

describe('useDeleteReport', () => {
  it('should call deleteReport mutation', async () => {
    const { result } = renderHook(() => useDeleteReport(), {
      wrapper: MockProvider,
    });

    const deleteReport = result.current[0];
    expect(deleteReport).toBeInstanceOf(Function);
  });
});

describe('useGenerateCostEstimateReport', () => {
  it('should call generateCostEstimateReport mutation', async () => {
    const { result } = renderHook(() => useGenerateCostEstimateReport(), {
      wrapper: MockProvider,
    });

    const generateCostEstimateReport = result.current[0];
    expect(generateCostEstimateReport).toBeInstanceOf(Function);
  });
});

describe('useGenerateExplanatoryReport', () => {
  it('should call generateExplanatoryReport mutation', async () => {
    const { result } = renderHook(() => useGenerateExplanatoryReport(), {
      wrapper: MockProvider,
    });

    const generateExplanatoryReport = result.current[0];
    expect(generateExplanatoryReport).toBeInstanceOf(Function);
  });
});

describe('useGenerateSpecificationReport', () => {
  it('should call generateSpecificationReport mutation', async () => {
    const { result } = renderHook(() => useGenerateSpecificationReport(), {
      wrapper: MockProvider,
    });

    const generateSpecificationReport = result.current[0];
    expect(generateSpecificationReport).toBeInstanceOf(Function);
  });
});
import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { useGenerateCostEstimateReport } from '@doronnahum/reports.hooks.use-reports';
import { vi } from 'vitest';
import { GenerateReportAction } from './generate-report-action.js';

// Mock the react-router-dom navigate function
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock the useGenerateCostEstimateReport hook
const mockGenerateReportFn = vi.fn();
const mockUseGenerateCostEstimateReport = vi.fn(() => [mockGenerateReportFn, { loading: false, error: undefined, data: undefined }]);

vi.mock('@doronnahum/reports.hooks.use-reports', () => ({
  useGenerateCostEstimateReport: mockUseGenerateCostEstimateReport,
}));

describe('GenerateReportAction', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    mockGenerateReportFn.mockClear();
    mockUseGenerateCostEstimateReport.mockClear(); // Clear mocks before each test
  });

  it('should render with the default label', () => {
    mockUseGenerateCostEstimateReport.mockReturnValue([
      mockGenerateReportFn,
      { loading: false, error: undefined, data: undefined },
    ]);

    render(
      <MockProvider>
        <GenerateReportAction estimateId="123" />
      </MockProvider>
    );
    expect(screen.getByText('Generate Report')).toBeInTheDocument();
  });

  it('should call generateReport and navigate on click', async () => {
    const reportData = { id: 'report-123', name: 'Test Report', type: 'CostEstimate' };
    mockGenerateReportFn.mockResolvedValueOnce(reportData); // Simulate successful report generation
    mockUseGenerateCostEstimateReport.mockReturnValueOnce([
      mockGenerateReportFn,
      { loading: false, error: undefined, data: undefined }, // Initial state
    ]).mockReturnValueOnce([
      mockGenerateReportFn,
      { loading: true, error: undefined, data: undefined }, // Loading state
    ]).mockReturnValueOnce([
      mockGenerateReportFn,
      { loading: false, error: undefined, data: reportData }, // Data loaded state
    ]);

    render(
      <MockProvider>
        <GenerateReportAction estimateId="123" />
      </MockProvider>
    );

    const button = screen.getByRole('button', { name: /generate report/i });
    fireEvent.click(button);

    expect(mockGenerateReportFn).toHaveBeenCalledWith({ estimateId: '123' });
    // Wait for the report to be "generated" and then navigation to occur
    // In a real test, you might use findByText for a success message or check if the mockNavigate was called.
    // Given the component's useEffect, the navigation happens after newReport is set.
    // For this specific test, we need to ensure the hook updates, and for that we need to re-render or trigger an update.
    // The current mockReturnValueOnce chain effectively simulates this by providing different states.

    // A small delay to allow useEffect to run after the mock data is "set"
    await vi.waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/reports/report-123');
    });
  });

  it('should display "Generating..." while loading', () => {
    mockUseGenerateCostEstimateReport.mockReturnValue([
      mockGenerateReportFn,
      { loading: true, error: undefined, data: undefined },
    ]);
    render(
      <MockProvider>
        <GenerateReportAction estimateId="123" />
      </MockProvider>
    );
    expect(screen.getByText('Generating...')).toBeInTheDocument();
  });

  it('should call onError callback when an error occurs', async () => {
    const error = new Error('Failed to generate report');
    mockGenerateReportFn.mockRejectedValueOnce(error); // Simulate an error during generation
    const onErrorMock = vi.fn();

    mockUseGenerateCostEstimateReport.mockReturnValueOnce([
      mockGenerateReportFn,
      { loading: false, error: undefined, data: undefined },
    ]).mockReturnValueOnce([
      mockGenerateReportFn,
      { loading: true, error: undefined, data: undefined },
    ]).mockReturnValueOnce([
      mockGenerateReportFn,
      { loading: false, error: error, data: undefined },
    ]);

    render(
      <MockProvider>
        <GenerateReportAction estimateId="123" onError={onErrorMock} />
      </MockProvider>
    );

    const button = screen.getByRole('button', { name: /generate report/i });
    fireEvent.click(button);

    await vi.waitFor(() => {
      expect(onErrorMock).toHaveBeenCalledWith(error);
    });
  });

  it('should call onReportGenerated callback when report is successfully generated', async () => {
    const reportData = { id: 'report-456', name: 'Another Report', type: 'CostEstimate' };
    mockGenerateReportFn.mockResolvedValueOnce(reportData);
    const onReportGeneratedMock = vi.fn();

    mockUseGenerateCostEstimateReport.mockReturnValueOnce([
      mockGenerateReportFn,
      { loading: false, error: undefined, data: undefined },
    ]).mockReturnValueOnce([
      mockGenerateReportFn,
      { loading: true, error: undefined, data: undefined },
    ]).mockReturnValueOnce([
      mockGenerateReportFn,
      { loading: false, error: undefined, data: reportData },
    ]);

    render(
      <MockProvider>
        <GenerateReportAction estimateId="456" onReportGenerated={onReportGeneratedMock} />
      </MockProvider>
    );

    const button = screen.getByRole('button', { name: /generate report/i });
    fireEvent.click(button);

    await vi.waitFor(() => {
      expect(onReportGeneratedMock).toHaveBeenCalledWith(reportData);
    });
  });
});
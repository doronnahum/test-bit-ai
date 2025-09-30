import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockReportInstances } from '@doronnahum/reports.entities.report';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { ReportList } from './report-list.js';
import { useReports } from '@doronnahum/reports.hooks.use-reports';

// Mock the useReports hook to control its behavior in tests
jest.mock('@doronnahum/reports.hooks.use-reports', () => ({
  useReports: jest.fn(),
}));

const mockUseReports = useReports as jest.Mock;

describe('ReportList', () => {
  // Clear mocks before each test to ensure isolation
  beforeEach(() => {
    mockUseReports.mockReset();
  });

  it('should render loading state', async () => {
    mockUseReports.mockReturnValue({
      reports: undefined,
      loading: true,
      error: undefined,
    });

    render(
      <DoronnahumTheme>
        <MockProvider noRouter={true}>
          <ReportList />
        </MockProvider>
      </DoronnahumTheme>
    );

    expect(screen.getByText('Loading reports...')).toBeInTheDocument();
  });

  it('should render no reports found message', async () => {
    mockUseReports.mockReturnValue({
      reports: [],
      loading: false,
      error: undefined,
    });

    render(
      <DoronnahumTheme>
        <MockProvider noRouter={true}>
          <ReportList />
        </MockProvider>
      </DoronnahumTheme>
    );

    expect(screen.getByText('No reports found.')).toBeInTheDocument();
  });

  it('should render report items', async () => {
    const mockReports = mockReportInstances();
    mockUseReports.mockReturnValue({
      reports: mockReports,
      loading: false,
      error: undefined,
    });

    render(
      <DoronnahumTheme>
        <MockProvider noRouter={true}>
          <ReportList />
        </MockProvider>
      </DoronnahumTheme>
    );

    // Wait for the content to be rendered, especially if there's any state transition
    await waitFor(() => {
      mockReports.forEach((report) => {
        expect(screen.getByText(report.name)).toBeInTheDocument();
        if (report.data?.description) {
          expect(screen.getByText(report.data.description)).toBeInTheDocument();
        }
      });
      // Check for the number of rendered cards (assuming Card has role 'article' or similar)
      const reportCards = screen.getAllByRole('article');
      expect(reportCards.length).toBe(mockReports.length);
    });
  });

  it('should render error message', async () => {
    const errorMessage = 'Failed to fetch reports.';
    mockUseReports.mockReturnValue({
      reports: undefined,
      loading: false,
      error: new Error(errorMessage),
    });

    render(
      <DoronnahumTheme>
        <MockProvider noRouter={true}>
          <ReportList />
        </MockProvider>
      </DoronnahumTheme>
    );

    expect(screen.getByText(`Error loading reports: ${errorMessage}`)).toBeInTheDocument();
  });

  it('should render a title if provided', async () => {
    const testTitle = 'My Project Reports';
    mockUseReports.mockReturnValue({
      reports: [], // Can be any state, as we're testing the title rendering
      loading: false,
      error: undefined,
    });

    render(
      <DoronnahumTheme>
        <MockProvider noRouter={true}>
          <ReportList title={testTitle} />
        </MockProvider>
      </DoronnahumTheme>
    );

    expect(screen.getByRole('heading', { level: 2, name: testTitle })).toBeInTheDocument();
  });
});
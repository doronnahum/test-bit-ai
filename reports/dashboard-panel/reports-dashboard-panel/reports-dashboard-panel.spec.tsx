import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { MemoryRouter } from 'react-router-dom';
import { ReportsDashboardPanel } from './reports-dashboard-panel.js';
import { type UseReportsOptions } from '@doronnahum/reports.hooks.use-reports';

type PlainReport = NonNullable<UseReportsOptions['mockData']>[number];

const mockReports: PlainReport[] = [
  {
    id: 'report-1',
    name: 'Report 1',
    data: {
      description: 'Description for Report 1',
    },
    createdAt: new Date('2023-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2023-01-01T00:00:00Z').toISOString(),
    type: 'COST_ESTIMATE',
    owner: 'test-owner-1',
  },
  {
    id: 'report-2',
    name: 'Report 2',
    data: {
      description: 'Description for Report 2',
    },
    createdAt: new Date('2023-01-02T00:00:00Z').toISOString(),
    updatedAt: new Date('2023-01-02T00:00:00Z').toISOString(),
    type: 'SPECIFICATION',
    owner: 'test-owner-1',
  },
];

describe('ReportsDashboardPanel', () => {
  it('renders loading state', () => {
    render(
      <MockProvider>
        <MemoryRouter>
          <ReportsDashboardPanel hookOptions={{ mockData: undefined }} />
        </MemoryRouter>
      </MockProvider>
    );
    expect(screen.getByText('Loading reports...')).toBeInTheDocument();
  });

  it('renders "No recent reports found" message when no reports are available', () => {
    render(
      <MockProvider>
        <MemoryRouter>
          <ReportsDashboardPanel hookOptions={{ mockData: [] }} />
        </MemoryRouter>
      </MockProvider>
    );
    expect(screen.getByText('No recent reports found.')).toBeInTheDocument();
  });

  it('renders a list of reports when available', () => {
    render(
      <MockProvider>
        <MemoryRouter>
          <ReportsDashboardPanel hookOptions={{ mockData: mockReports }} />
        </MemoryRouter>
      </MockProvider>
    );
    expect(screen.getByText('Report 1')).toBeInTheDocument();
    expect(screen.getByText('Report 2')).toBeInTheDocument();
  });
});
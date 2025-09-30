import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { type PlainReport } from '@doronnahum/reports.entities.report';
import { ReportList } from './report-list.js';

const customMockReports: PlainReport[] = [
  {
    id: '1',
    name: 'Initial Specification Report',
    type: 'SPECIFICATION',
    createdAt: new Date('2023-10-26T10:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-26T10:00:00Z').toISOString(),
    data: {
      description: 'A detailed work specification for the new residential project, outlining all materials and construction phases. Generated to provide a clear roadmap for contractors.',
      specificationId: 'spec-001',
      sections: [],
    },
  },
  {
    id: '2',
    name: 'Q4 Cost Estimate',
    type: 'COST_ESTIMATE',
    createdAt: new Date('2023-11-15T14:30:00Z').toISOString(),
    updatedAt: new Date('2023-11-15T14:30:00Z').toISOString(),
    data: {
      description: 'Cost estimate based on the "Standard" finishing level. This report breaks down expenses for labor, materials, and permits, reflecting current market prices.',
      estimateId: 'est-001',
      sections: [],
    },
  },
  {
    id: '3',
    name: 'Explanatory Report for Client',
    type: 'EXPLANATORY',
    createdAt: new Date('2023-12-01T09:00:00Z').toISOString(),
    updatedAt: new Date('2023-12-01T09:00:00Z').toISOString(),
    data: {
      description: 'A comprehensive document explaining the key assumptions, choices, and potential risks associated with the current project plan. Designed for client review and approval.',
      specificationId: 'spec-001',
      estimateId: 'est-001',
      sections: [],
    },
  },
];


export const BasicReportList = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ backgroundColor: 'var(--colors-surface-background)', padding: 'var(--spacing-xl)' }}>
          <ReportList hookOptions={{ mockData: customMockReports }} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const ReportListWithTitle = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
         <div style={{ backgroundColor: 'var(--colors-surface-background)', padding: 'var(--spacing-xl)' }}>
            <ReportList 
              title="Your Project Documents" 
              hookOptions={{ mockData: customMockReports }} 
            />
          </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const EmptyReportList = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ backgroundColor: 'var(--colors-surface-background)', padding: 'var(--spacing-xl)' }}>
          <ReportList 
            title="Archived Reports" 
            hookOptions={{ mockData: [] }} 
          />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};
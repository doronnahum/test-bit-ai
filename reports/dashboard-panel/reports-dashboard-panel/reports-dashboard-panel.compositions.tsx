import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { ReportsDashboardPanel } from './reports-dashboard-panel.js';
import { type UseReportsOptions } from '@doronnahum/reports.hooks.use-reports';

type PlainReport = NonNullable<UseReportsOptions['mockData']>[number];

const mockReports: PlainReport[] = [
  {
    id: 'report-1',
    name: 'אומדן עלויות - וילה בהרצליה',
    data: {
      description: 'אומדן מפורט לפרויקט בניית וילה, כולל רמת גימור "איכותי" והנחות יסוד.',
    },
    createdAt: new Date('2023-10-26T10:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-26T11:30:00Z').toISOString(),
    type: 'COST_ESTIMATE',
    owner: 'user-123',
  },
  {
    id: 'report-2',
    name: 'מפרט טכני - שיפוץ דירה',
    data: {
      description: 'מפרט עבודה מלא לשיפוץ דירת 4 חדרים בתל אביב, רמת גימור "סטנדרט".',
    },
    createdAt: new Date('2023-10-25T14:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-25T14:00:00Z').toISOString(),
    type: 'SPECIFICATION',
    owner: 'user-123',
  },
  {
    id: 'report-3',
    name: 'דוח הסברים - פגישת תכנון',
    data: {
      description: 'סיכום והסברים להחלטות שהתקבלו בפגישת התכנון מיום 24.10.2023.',
    },
    createdAt: new Date('2023-10-24T18:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-24T18:00:00Z').toISOString(),
    type: 'EXPLANATORY',
    owner: 'user-123',
  },
];

export const BasicReportsDashboardPanel = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: '32px', maxWidth: '450px', margin: '0 auto' }}>
          <ReportsDashboardPanel
            hookOptions={{
              mockData: mockReports.slice(0, 3),
            }}
          />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const EmptyReportsDashboardPanel = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: '32px', maxWidth: '450px', margin: '0 auto' }}>
          <ReportsDashboardPanel
            hookOptions={{
              mockData: [],
            }}
          />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const LimitedReportsDashboardPanel = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: '32px', maxWidth: '450px', margin: '0 auto' }}>
          <ReportsDashboardPanel
            limit={2}
            hookOptions={{
              mockData: mockReports,
            }}
          />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};
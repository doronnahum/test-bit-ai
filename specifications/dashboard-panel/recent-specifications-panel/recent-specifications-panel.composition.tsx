import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { type SpecificationItem } from '@doronnahum/specifications.hooks.use-specifications';
import { RecentSpecificationsPanel } from './recent-specifications-panel.js';

// Mock data that adheres to the SpecificationItem interface
const mockRecentSpecs: SpecificationItem[] = [
  {
    id: 'spec-001',
    name: 'מפרט וילה בכפר שמריהו',
    description: 'מפרט מלא לבניית וילה יוקרתית.',
    quantity: 1,
    createdAt: '2023-10-20T10:00:00Z',
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
  },
  {
    id: 'spec-002',
    name: 'שיפוץ דירת פנטהאוז בתל אביב',
    description: 'שיפוץ מקיף כולל מטבח ושני חדרי רחצה.',
    quantity: 1,
    createdAt: '2023-09-15T09:00:00Z',
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
  },
  {
    id: 'spec-003',
    name: 'תוספת קומה לבית פרטי ברעננה',
    description: 'אומדן ראשוני לתוספת בנייה.',
    quantity: 1,
    createdAt: '2023-11-01T12:00:00Z',
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 1 week ago
  },
  {
    id: 'spec-004',
    name: 'משרד הייטק - חלל עבודה פתוח',
    description: 'תכנון ועלויות עבור משרד בשטח 300 מ"ר.',
    quantity: 1,
    createdAt: '2023-08-10T14:00:00Z',
    updatedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 2 weeks ago
  },
  {
    id: 'spec-005',
    name: 'דירת קבלן - שדרוגים ותוספות',
    description: 'רשימת שדרוגים למפרט הקבלן הסטנדרטי.',
    quantity: 1,
    createdAt: '2023-10-25T16:00:00Z',
    updatedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(), // 20 days ago
  },
];

export const BasicRecentSpecificationsPanel = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: '32px', maxWidth: '500px', backgroundColor: 'var(--colors-surface-background)' }}>
          <RecentSpecificationsPanel mockData={mockRecentSpecs} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const EmptyStatePanel = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: '32px', maxWidth: '500px', backgroundColor: 'var(--colors-surface-background)' }}>
          <RecentSpecificationsPanel 
            mockData={[]} 
            title="מפרטים אחרונים"
          />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const CustomizedPanelWithLimitedItems = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: '32px', maxWidth: '500px', backgroundColor: 'var(--colors-surface-background)' }}>
          <RecentSpecificationsPanel
            title="3 המפרטים האחרונים"
            limit={3}
            mockData={mockRecentSpecs}
          />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};
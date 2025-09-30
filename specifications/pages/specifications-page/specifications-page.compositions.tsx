import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import type { SpecificationItem } from '@doronnahum/specifications.hooks.use-specifications';
import { SpecificationsPage } from './specifications-page.js';

const mockSpecItems: SpecificationItem[] = [
  {
    id: 'spec-1',
    name: 'פרויקט וילה בכפר',
    description: 'וילה מרווחת בשטח 250 מ"ר עם גינה ובריכה. המפרט מתמקד בחומרי גמר איכותיים.',
    quantity: 1,
    createdAt: new Date('2023-10-26T10:00:00Z').toISOString(),
    updatedAt: new Date('2023-11-01T14:30:00Z').toISOString(),
  },
  {
    id: 'spec-2',
    name: 'שיפוץ דירה במרכז העיר',
    description: 'שיפוץ כללי לדירת 3 חדרים, כולל החלפת צנרת, חשמל ועיצוב פנים מלא.',
    quantity: 1,
    createdAt: new Date('2023-09-15T08:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-20T11:00:00Z').toISOString(),
  },
  {
    id: 'spec-3',
    name: 'אומדן ראשוני למשרדים',
    description: 'הערכת תקציב ראשונית לחלל משרדים בשטח 500 מ"ר בסגנון "אופן-ספייס".',
    quantity: 1,
    createdAt: new Date('2023-11-05T12:00:00Z').toISOString(),
    updatedAt: new Date('2023-11-05T12:00:00Z').toISOString(),
  },
];

export const SpecificationsPageWithData = () => (
  <DoronnahumTheme>
    <MockProvider>
      <SpecificationsPage mockData={mockSpecItems} />
    </MockProvider>
  </DoronnahumTheme>
);

export const EmptySpecificationsPage = () => (
  <DoronnahumTheme>
    <MockProvider>
      <SpecificationsPage mockData={[]} />
    </MockProvider>
  </DoronnahumTheme>
);

/**
 * This composition demonstrates the loading/error state when no mock data is provided.
 * It forces the component to use its internal data-fetching hook within the mocked environment,
 * which will result in an error state as no specific GraphQL mock is provided.
 */
export const SpecificationsPageWithInternalFetching = () => (
    <DoronnahumTheme>
      <MockProvider>
        <SpecificationsPage />
      </MockProvider>
    </DoronnahumTheme>
);
import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import {
  Estimate,
  mockEstimates,
} from '@doronnahum/estimates.entities.estimate';
import { EstimateList } from './estimate-list.js';

const basicEstimates = mockEstimates().slice(0, 3);

export const BasicEstimateList = () => (
  <DoronnahumTheme>
    <MockProvider>
      <div style={{ padding: 'var(--spacing-large)' }}>
        <EstimateList estimates={basicEstimates} />
      </div>
    </MockProvider>
  </DoronnahumTheme>
);

const customEstimates = [
  Estimate.from({
    id: 'est-001',
    name: 'פרויקט וילה בגליל',
    description:
      'אומדן ראשוני לבניית וילה פרטית באזור הגליל, כולל פיתוח שטח וגינון. רמת גימור סטנדרטית.',
    items: [],
    totalCost: 2800000,
    createdAt: new Date('2024-03-10T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-03-15T00:00:00Z').toISOString(),
  }),
  Estimate.from({
    id: 'est-002',
    name: 'שיפוץ מקיף לדירת פנטהאוז',
    description:
      'זוהי דוגמה לתיאור ארוך במיוחד שנועד לבדוק את יכולת הקיצוץ של הטקסט בכרטיס. התיאור צריך להיות מספיק ארוך כדי שיחרוג משלוש השורות המוקצות לו, מה שיגרום להופעת שלוש נקודות (...) ולהדגים את האופן שבו העיצוב מתמודד עם תוכן גולש ושומר על אסתטיקה אחידה.',
    items: [],
    totalCost: 1200000,
    createdAt: new Date('2024-02-20T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-02-28T00:00:00Z').toISOString(),
  }),
  Estimate.from({
    id: 'est-003',
    name: 'בניית יחידת דיור בחצר',
    description: 'אומדן לבניית יחידת דיור קטנה וחסכונית בשטח של 40 מ"ר.',
    items: [],
    totalCost: 350000,
    createdAt: new Date('2024-04-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-04-01T00:00:00Z').toISOString(),
  }),
];

export const EstimateListWithLongDescription = () => (
  <DoronnahumTheme>
    <MockProvider>
      <div style={{ padding: 'var(--spacing-large)' }}>
        <EstimateList estimates={customEstimates} />
      </div>
    </MockProvider>
  </DoronnahumTheme>
);

export const SingleEstimateInList = () => (
  <DoronnahumTheme>
    <MockProvider>
      <div style={{ padding: 'var(--spacing-large)', maxWidth: '400px' }}>
        <EstimateList estimates={basicEstimates.slice(0, 1)} />
      </div>
    </MockProvider>
  </DoronnahumTheme>
);
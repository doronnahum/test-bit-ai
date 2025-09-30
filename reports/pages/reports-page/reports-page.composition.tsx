import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { ReportsPage } from './reports-page.js';

const mockReports = [
  {
    id: '1',
    name: 'אומדן עלויות - וילה בגבעתיים',
    type: 'COST_ESTIMATE',
    createdAt: new Date('2024-07-21T10:00:00Z').toISOString(),
    updatedAt: new Date('2024-07-22T11:30:00Z').toISOString(),
    data: {
      description: 'אומדן מפורט לפרויקט בניית וילה פרטית, מבוסס על רמת גימור "איכותי". כולל פירוט עלויות שלד, גמר, מערכות ופיתוח חוץ.',
      estimateId: 'est-villa-001',
      sections: [],
    },
  },
  {
    id: '2',
    name: 'מפרט טכני - פרויקט תמ"א',
    type: 'SPECIFICATION',
    createdAt: new Date('2024-06-15T14:30:00Z').toISOString(),
    updatedAt: new Date('2024-06-15T14:30:00Z').toISOString(),
    data: {
      description: 'מפרט עבודה מלא לפרויקט חיזוק ותוספת בנייה במסגרת תמ"א 38. מגדיר את כל החומרים ושלבי הבנייה.',
      specificationId: 'spec-tama-002',
      sections: [],
    },
  },
  {
    id: '3',
    name: 'דוח הסברים - שיפוץ דירת קבלן',
    type: 'EXPLANATORY',
    createdAt: new Date('2024-05-30T09:00:00Z').toISOString(),
    updatedAt: new Date('2024-05-30T09:00:00Z').toISOString(),
    data: {
      description: 'מסמך המפרט את ההנחות והבחירות שהובילו לאומדן העלויות עבור שדרוג דירת קבלן סטנדרטית לרמת פרימיום.',
      specificationId: 'spec-upgrade-003',
      estimateId: 'est-upgrade-003',
      sections: [],
    },
  },
];

export const BasicReportsPage = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <ReportsPage hookOptions={{ mockData: mockReports }} />
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const EmptyReportsPage = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <ReportsPage hookOptions={{ mockData: [] }} />
      </MockProvider>
    </DoronnahumTheme>
  );
};
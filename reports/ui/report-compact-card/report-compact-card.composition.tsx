import React from 'react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { createReport } from '@doronnahum/reports.entities.report';
import { ReportCompactCard } from './report-compact-card.js';

const basicReport = createReport({
  id: 'report-1',
  name: 'אומדן עלויות רבעון 2',
  data: {
    description: 'אומדן עלויות מקיף המבוסס על רמת גימור סטנדרטית, מעודכן לרבעון השני של השנה.',
  },
});

const longDescriptionReport = createReport({
  id: 'report-2',
  name: 'דוח הסברים מפורט ללקוח',
  data: {
    description: 'דוח זה מפרט את כל ההנחות, השיקולים וההחלטות שהתקבלו במהלך תהליך התכנון הראשוני. הוא נועד לספק שקיפות מלאה ולהבטיח הבנה משותפת של כל פרטי הפרויקט לפני היציאה לביצוע.',
  },
});

const noDescriptionReport = createReport({
  id: 'report-3',
  name: 'מפרט עבודה - שלד',
  data: {
    description: undefined,
  },
});

export const BasicReportCompactCard = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: 'var(--spacing-large)', width: '300px' }}>
          <ReportCompactCard report={basicReport} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const ReportCardWithLongDescription = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: 'var(--spacing-large)', width: '300px', height: '150px' }}>
          <ReportCompactCard report={longDescriptionReport} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const PanelOfReportCards = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: 'var(--spacing-large)',
            padding: 'var(--spacing-large)',
            height: '200px',
            backgroundColor: 'var(--colors-surface-secondary)',
          }}
        >
          <ReportCompactCard report={basicReport} />
          <ReportCompactCard report={longDescriptionReport} />
          <ReportCompactCard report={noDescriptionReport} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};
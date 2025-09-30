import React from 'react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import {
  mockSpecifications,
  Specification,
} from '@doronnahum/specifications.entities.specification';
import { SpecificationList } from './specification-list.js';

const allMockSpecs = mockSpecifications();

export const BasicSpecificationList = () => {
  const specifications = allMockSpecs.slice(0, 3);

  return (
    <DoronnahumTheme>
      <MockProvider>
        <div
          style={{
            padding: 'var(--spacing-xl)',
            maxWidth: '800px',
            margin: '0 auto',
          }}
        >
          <SpecificationList specifications={specifications} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const SpecificationListWithMultipleItems = () => {
  const specifications = [
    ...allMockSpecs,
    ...allMockSpecs.map((spec) =>
      Specification.from({ ...spec.toObject(), id: `${spec.id}-copy-1` })
    ),
    ...allMockSpecs.map((spec) =>
      Specification.from({ ...spec.toObject(), id: `${spec.id}-copy-2` })
    ),
  ];

  return (
    <DoronnahumTheme>
      <MockProvider>
        <div
          style={{
            padding: 'var(--spacing-xl)',
            maxWidth: '800px',
            margin: '0 auto',
          }}
        >
          <SpecificationList specifications={specifications} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const SpecificationListWithVaryingContent = () => {
  const customSpecifications = [
    Specification.from({
      id: 'spec-short',
      name: 'שלד המבנה',
      description:
        'יסודות, רצפות, קירות, ותקרה. הבסיס של כל פרויקט בנייה.',
      items: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    Specification.from({
      id: 'spec-long-desc',
      name: 'מערכות אינסטלציה וביוב',
      description:
        'כולל את כל צנרת המים והביוב, נקודות מים חמים וקרים למטבח, חדרי רחצה ושירותים. התקנה של כלים סניטריים בסיסיים, הכנה למערכת סולארית, וחיבור לתשתיות העירוניות בהתאם לתקנים הנדרשים.',
      items: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    Specification.from({
      id: 'spec-long-title',
      name: 'עבודות גמר, חיפויים, ריצופים, וצבע לקירות ותקרות',
      description:
        'ריצוף גרניט פורצלן סטנדרטי, חיפוי קירות בחדרים רטובים, וצבע אקרילי לבן.',
      items: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  ];

  return (
    <DoronnahumTheme>
      <MockProvider>
        <div
          style={{
            padding: 'var(--spacing-xl)',
            maxWidth: '800px',
            margin: '0 auto',
          }}
        >
          <SpecificationList specifications={customSpecifications} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};
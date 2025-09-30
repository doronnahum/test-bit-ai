import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Tabs } from './tabs.js';
import type { TabItem } from './tab-item-type.js';

const basicTabsData: TabItem[] = [
  {
    label: 'תכנון ראשוני',
    content: (
      <div>
        <h4>צמצום חוסר ודאות והעצמת הבונה הפרטי.</h4>
        <p>
          המטרה היא לשמש כלי עזר משמעותי לקבלת החלטות. לכל פריט במפרט משוייך טווח עלות בהתאם לרמת הגימור, כך שהאומדן משקף את הציפיות העיצוביות והתקציביות.
        </p>
      </div>
    ),
  },
  {
    label: 'אומדן עלויות',
    content: (
      <div>
        <h4>אומדן כולל ועדכני עם פירוט.</h4>
        <p>
          בסוף התהליך מתקבל אומדן עלויות עם פירוט לפי קטגוריות וסעיפים (למשל, שלד, גמר), המאפשר הבנה מעמיקה של מבנה התקציב.
        </p>
      </div>
    ),
  },
  {
    label: 'מפרט עבודה',
    content: (
      <div>
        <h4>רשימה מפורטת של פריטי העבודה.</h4>
        <p>
          רשימה מפורטת של פריטי העבודה עם כמויות, הניתנת לעריכה. המפרט מהווה בסיס לתקשורת עם קבלנים ובעלי מקצוע.
        </p>
      </div>
    ),
  },
];

export const BasicTabs = () => {
  return (
    <DoronnahumTheme>
      <div style={{ padding: 'var(--spacing-large)' }}>
        <Tabs tabs={basicTabsData} />
      </div>
    </DoronnahumTheme>
  );
};

const imageStyle: React.CSSProperties = {
  width: '100%',
  height: '250px',
  objectFit: 'cover',
  borderRadius: 'var(--borders-radius-medium)',
  marginTop: 'var(--spacing-default)',
};

const finishLevelsTabsData: TabItem[] = [
    {
        label: 'חסכוני',
        content: (
          <div>
            <p><strong>טווח עלות:</strong> 6,000–8,000 ₪/מ"ר. מתאים למי שמחפש פתרונות פונקציונליים בתקציב מוגבל.</p>
            <img 
              src="https://images.unsplash.com/photo-1602250698774-469b27275d89?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhdGElMjBvcmdhbml6YXRpb24lMjBibHVlfGVufDF8MHx8Ymx1ZXwxNzU5MTY1OTQzfDA&ixlib=rb-4.1.0" 
              alt="Blue joints abstract" 
              style={imageStyle}
            />
          </div>
        ),
      },
      {
        label: 'סטנדרט',
        content: (
          <div>
            <p><strong>טווח עלות:</strong> 8,000–11,000 ₪/מ"ר. האיזון המושלם בין איכות למחיר, הבחירה הפופולרית ביותר.</p>
            <img 
              src="https://images.unsplash.com/photo-1599104040457-fe0e8c9ae77e?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGRhdGElMjBvcmdhbml6YXRpb24lMjBibHVlfGVufDF8MHx8Ymx1ZXwxNzU5MTY1OTQzfDA&ixlib=rb-4.1.0" 
              alt="Blue and white glass windows" 
              style={imageStyle}
            />
          </div>
        ),
      },
      {
        label: 'איכותי',
        content: (
          <div>
            <p><strong>טווח עלות:</strong> 11,000–15,000 ₪/מ"ר. למי שאינו מתפשר על חומרים ורמת ביצוע גבוהה.</p>
            <img 
              src="https://images.unsplash.com/photo-1658967136188-415466c22b9c?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMGRhdGElMjBvcmdhbml6YXRpb24lMjBibHVlfGVufDF8MHx8Ymx1ZXwxNzU5MTY1OTQzfDA&ixlib=rb-4.1.0" 
              alt="Background pattern"
              style={imageStyle}
            />
          </div>
        ),
      },
      {
        label: 'פרימיום',
        content: (
          <div>
            <p><strong>טווח עלות:</strong> 15,000 ₪/מ"ר ומעלה. היוקרה והאיכות הגבוהות ביותר, ללא פשרות.</p>
            <img 
              src="https://images.unsplash.com/photo-1705693346612-a215b733c3d3?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw0fHxhYnN0cmFjdCUyMGRhdGElMjBvcmdhbml6YXRpb24lMjBibHVlfGVufDF8MHx8Ymx1ZXwxNzU5MTY1OTQzfDA&ixlib=rb-4.1.0" 
              alt="A group of squares that are on a wall"
              style={imageStyle}
            />
          </div>
        ),
      },
];

export const TabsWithFinishLevels = () => {
  return (
    <DoronnahumTheme>
      <div style={{ padding: 'var(--spacing-large)', maxWidth: '800px', margin: 'auto' }}>
        <Tabs tabs={finishLevelsTabsData} />
      </div>
    </DoronnahumTheme>
  );
};

export const TabsWithPreSelectedTab = () => {
  return (
    <DoronnahumTheme>
      <div style={{ padding: 'var(--spacing-large)' }}>
        <Tabs tabs={basicTabsData} defaultActiveTab={1} />
      </div>
    </DoronnahumTheme>
  );
};
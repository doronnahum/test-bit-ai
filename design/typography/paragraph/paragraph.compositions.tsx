import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Paragraph } from './paragraph.js';

export const BasicUsage = () => {
  return (
    <DoronnahumTheme>
      <div style={{ padding: '20px', maxWidth: '600px' }}>
        <Paragraph>
          התכנון הראשוני. המטרה היא לצמצם את חוסר הוודאות, להעצים את הבונה הפרטי, ולשמש כלי עזר משמעותי לקבלת החלטות. לכל פריט במפרט משוייך טווח עלות בהתאם לרמת הגימור — כך שאומדן משקף את הציפיות העיצוביות/תקציביות.
        </Paragraph>
      </div>
    </DoronnahumTheme>
  );
};

export const AsDifferentElements = () => {
  return (
    <DoronnahumTheme>
      <div style={{ padding: '20px', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Paragraph>
          זוהי פסקה רגילה המשתמשת באלמנט ברירת המחדל ('p').
        </Paragraph>
        <Paragraph element="div">
          זוהי פסקה המשתמשת באלמנט 'div'. שימושי לעטיפת תוכן שאינו בהכרח פסקה סמנטית.
        </Paragraph>
        <div>
          <Paragraph element="span">
            קטע טקסט זה הוא 'span'.{' '}
          </Paragraph>
          <Paragraph element="span">
            הוא נשאר באותה שורה עם הקטע הקודם.
          </Paragraph>
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const WithCustomStyling = () => {
  return (
    <DoronnahumTheme>
      <div style={{ padding: '20px', maxWidth: '600px' }}>
        <Paragraph
          style={{
            fontSize: 'var(--typography-sizes-body-large)',
            color: 'var(--colors-primary)',
            fontWeight: 'var(--typography-font-weight-bold)',
          }}
        >
          אפשר לדלג על שאלות, לגלול ולשנות תשובות; שינוי יעדכן את האומדן בזמן אמת.
        </Paragraph>
        <Paragraph>
          תשובה "לא ידוע" תגרור הערכת ברירת מחדל/טמפלט מבוסס שוק. הצגת אומדן עדכני וגרף חזותי של חלוקת התקציב לאורך התהליך.
        </Paragraph>
      </div>
    </DoronnahumTheme>
  );
};
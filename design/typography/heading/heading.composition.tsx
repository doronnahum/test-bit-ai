import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Heading } from './heading.js';

export const AllHeadingLevels = () => {
  return (
    <DoronnahumTheme>
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Heading level={1}>תכנון ראשוני (רמה 1)</Heading>
        <Heading level={2}>מסלולי איסוף נתונים (רמה 2)</Heading>
        <Heading level={3}>יועץ AI (רמה 3)</Heading>
        <Heading level={4}>תפוקה סופית (רמה 4)</Heading>
        <Heading level={5}>רמת גימור: חסכוני (רמה 5)</Heading>
        <Heading level={6}>פרטי המפרט (רמה 6)</Heading>
      </div>
    </DoronnahumTheme>
  );
};

export const MismatchedVisualLevels = () => {
  return (
    <DoronnahumTheme>
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '600px' }}>
        <Heading level={1} visualLevel={3}>
          כותרת H1, נראית כמו H3
        </Heading>
        <p style={{ fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-secondary)' }}>
          זוהי כותרת H1 סמנטית, אך העיצוב שלה תואם לכותרת H3. שימושי לשמירה על היררכיה סמנטית נכונה מבלי להתפשר על העיצוב.
        </p>
        <Heading level={4} visualLevel={2}>
          כותרת H4, נראית כמו H2
        </Heading>
        <p style={{ fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-secondary)' }}>
          זוהי כותרת H4 סמנטית, אך היא בולטת ויזואלית כמו כותרת H2. מתאים להדגשת כותרות משנה חשובות.
        </p>
      </div>
    </DoronnahumTheme>
  );
};

export const HeadingsInContext = () => {
  return (
    <DoronnahumTheme>
      <div style={{ padding: '20px', maxWidth: '800px', fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-default)' }}>
        <Heading level={1}>אומדן עלויות בנייה</Heading>
        <p>המטרה היא לצמצם את חוסר הוודאות, להעצים את הבונה הפרטי, ולשמש כלי עזר משמעותי לקבלת החלטות.</p>
        
        <Heading level={2}>טווח עלויות לפי רמת גימור</Heading>
        <p>לכל פריט במפרט משוייך טווח עלות בהתאם לרמת הגימור — כך שאומדן משקף את הציפיות העיצוביות/תקציביות.</p>
        
        <Heading level={3}>תמורה גבוהה לכסף (סטנדרט)</Heading>
        <p>עלות: 8,000–11,000 ₪/מ"ר</p>
        
        <Heading level={3}>איכותי</Heading>
        <p>עלות: 11,000–15,000 ₪/מ"ר</p>
        
        <Heading level={2}>חוויית הצ'אט</Heading>
        <p>איסוף נתונים מתבצע כ"שיחה" במקום טפסים סטנדרטיים. ניתן לדלוג על שאלות, לשנות תשובות, ולקבל עדכון של האומדן בזמן אמת.</p>
      </div>
    </DoronnahumTheme>
  );
};
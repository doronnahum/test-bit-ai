import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Heading } from '@doronnahum/design.typography.heading';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import { SectionLayout } from './section-layout.js';

export const BasicSectionLayout = () => {
  return (
    <DoronnahumTheme>
      <SectionLayout
        title="התכנון הראשוני"
        subtitle="המטרה היא לצמצם את חוסר הוודאות, להעצים את הבונה הפרטי, ולשמש כלי עזר משמעותי לקבלת החלטות."
      >
        <Paragraph>
          לכל פריט במפרט משוייך טווח עלות בהתאם לרמת הגימור — כך שאומדן משקף את
          הציפיות העיצוביות/תקציביות: חסכוני / בסיסי: 6,000–8,000 ₪/מ"ר, תמורה
          גבוהה לכסף (סטנדרט): 8,000–11,000 ₪/מ"ר, איכותי: 11,000–15,000 ₪/מ"ר,
          ויוקרתי / פרימיום: 15,000 ₪/מ"ר ומעלה.
        </Paragraph>
      </SectionLayout>
    </DoronnahumTheme>
  );
};

export const FullHeaderSectionLayout = () => {
  return (
    <DoronnahumTheme>
      <SectionLayout
        caption="חווית משתמש"
        title="מסלולי איסוף נתונים"
        subtitle="תמצית שני מסלולים שונים בחוויית המשתמש — אך שניהם מתכנסים לאותה תוצאת יעד: מפרט מלא, דינמי וניתן לעריכה."
      >
        <div style={{ display: 'flex', gap: '32px', textAlign: 'center' }}>
          <div>
            <Heading level={3}>מהיר ואינטואיטיבי</Heading>
            <Paragraph>
              3–5 שאלות בסיסיות; המערכת משלימה פרטים באמצעות טמפלט מקובל בשוק;
              מפיק אומדן ראשוני מהיר.
            </Paragraph>
          </div>
          <div>
            <Heading level={3}>מפורט ומושכל</Heading>
            <Paragraph>
              שיחה מלאה עם התאמת רכיבי קלט (טקסט, מספר, תמונה, דירוג) והצגת
              השפעות תקציביות לכל בחירה.
            </Paragraph>
          </div>
        </div>
      </SectionLayout>
    </DoronnahumTheme>
  );
};

export const ContentOnlySectionLayout = () => {
  return (
    <DoronnahumTheme>
      <SectionLayout>
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <Heading level={2}>תפוקה סופית</Heading>
          <Paragraph>
            בסוף התהליך מתקבל מפרט עבודה: רשימה מפורטת של פריטי העבודה עם
            כמויות, ניתנת לעריכה. אומדן עלויות: אומדן כולל ועדכני עם פירוט
            לפי קטגוריות וסעיפים. דוח הסברים: דוח מקיף המפרט את ההנחות
            וההסברים מאחורי כל בחירה שנעשתה.
          </Paragraph>
        </div>
      </SectionLayout>
    </DoronnahumTheme>
  );
};
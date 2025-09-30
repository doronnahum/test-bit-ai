import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { TabItem } from '@doronnahum/design.navigation.tabs';
import { PageLayout } from './page-layout.js';

export const BasicPageLayout = () => {
  return (
    <DoronnahumTheme>
      <MemoryRouter>
        <PageLayout
          title="אומדן עלויות בנייה - ברוכים הבאים"
          description="התחילו כאן את תהליך תכנון פרויקט הבנייה שלכם. כלי אונליין להערכת עלויות בנייה, המאפשר לכם לקבל אומדן ראשוני, מפורט ומושכל."
        >
          <div style={{ padding: 'var(--spacing-large)', backgroundColor: 'var(--colors-surface-primary)', borderRadius: 'var(--borders-radius-large)' }}>
            <h1 style={{ fontSize: 'var(--typography-sizes-heading-h2)', marginBottom: 'var(--spacing-default)' }}>תכנון פרויקט הבנייה שלך מתחיל כאן</h1>
            <p style={{ fontSize: 'var(--typography-sizes-body-large)', color: 'var(--colors-text-secondary)', lineHeight: 'var(--typography-line-height-base)' }}>
              המערכת שלנו נועדה לצמצם את חוסר הוודאות, להעצים אותך כבונה פרטי, ולשמש כלי עזר משמעותי לקבלת החלטות.
              באמצעות ממשק שיחה אינטואיטיבי, תוכל להגדיר את פרטי הפרויקט ולקבל אומדן עלויות מותאם אישית בזמן אמת.
            </p>
          </div>
        </PageLayout>
      </MemoryRouter>
    </DoronnahumTheme>
  );
};

export const PageLayoutWithNavigation = () => {
  const tabsData: TabItem[] = [
    {
      label: 'מפרט טכני',
      content: (
        <div>
          <h3 style={{ fontSize: 'var(--typography-sizes-heading-h3)' }}>מפרט עבודה דינמי</h3>
          <p style={{ color: 'var(--colors-text-secondary)' }}>
            כאן תוכלו לצפות ולערוך את רשימת פריטי העבודה המלאה. כל שינוי שתבצעו במפרט יתעדכן אוטומטית באומדן העלויות.
            ניתן להוסיף, להסיר ולשנות כמויות ורמות גימור לכל סעיף.
          </p>
          <ul style={{ listStylePosition: 'inside', paddingInlineStart: '0', direction: 'rtl' }}>
            <li>שלד: יסודות, קירות, תקרות</li>
            <li>גמר: ריצוף, חיפויים, צבע</li>
            <li>מערכות: אינסטלציה, חשמל, מיזוג</li>
          </ul>
        </div>
      ),
    },
    {
      label: 'אומדן עלויות',
      content: (
        <div>
          <h3 style={{ fontSize: 'var(--typography-sizes-heading-h3)' }}>אומדן עלויות מפורט</h3>
          <p style={{ color: 'var(--colors-text-secondary)' }}>
            אומדן העלויות מתעדכן בזמן אמת בהתאם לבחירות שלכם במפרט. הגרף מציג את חלוקת התקציב בין הקטגוריות השונות.
            טווח העלות לכל פריט משקף את רמת הגימור שנבחרה: חסכוני, סטנדרט, איכותי או פרימיום.
          </p>
          <div style={{ padding: 'var(--spacing-default)', backgroundColor: 'var(--colors-surface-secondary)', borderRadius: 'var(--borders-radius-medium)', marginTop: 'var(--spacing-default)' }}>
            <strong>עלות מוערכת כוללת: 1,850,000 ₪</strong>
          </div>
        </div>
      ),
    },
    {
      label: 'דוח סיכום',
      content: (
        <div>
          <h3 style={{ fontSize: 'var(--typography-sizes-heading-h3)' }}>סיכום והסברים</h3>
          <p style={{ color: 'var(--colors-text-secondary)' }}>
            בסוף התהליך, המערכת מפיקה דוח מקיף המפרט את כל ההנחות והבחירות שנעשו.
            את הדוח ניתן לשמור, לשתף עם אנשי מקצוע, או להדפיס לשימוש עתידי.
          </p>
        </div>
      ),
    }
  ];

  return (
    <DoronnahumTheme>
      <MemoryRouter>
        <PageLayout
          title="ניהול פרויקט"
          description="נהלו את מפרט העבודה, עקבו אחר אומדן העלויות והפיקו דוחות סיכום."
          tabs={tabsData}
        >
          {/* The PageLayout's children are not used here, as the Tabs component manages its own content panels. */}
        </PageLayout>
      </MemoryRouter>
    </DoronnahumTheme>
  );
};

export const ContentRichPageLayout = () => {
  return (
    <DoronnahumTheme>
      <MemoryRouter>
        <PageLayout
          title="יועץ AI לבנייה"
          description="שוחח עם יועץ AI לקבלת מידע, יתרונות וחסרונות, והבנת משמעויות של החלטות בנייה שונות."
        >
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-large)',
          }}>
            <h1 style={{ fontSize: 'var(--typography-sizes-heading-h2)', textAlign: 'center' }}>שוחח עם יועץ AI</h1>
            <div style={{ padding: 'var(--spacing-large)', backgroundColor: 'var(--colors-surface-primary)', borderRadius: 'var(--borders-radius-large)' }}>
              <p style={{ margin: 0, fontWeight: 'var(--typography-font-weight-medium)' }}>היועץ:</p>
              <p style={{ margin: 'var(--spacing-small) 0 0 0', color: 'var(--colors-text-secondary)' }}>שלום! אני כאן כדי לעזור לך עם שאלות בנושא בנייה. במה אוכל לעזור היום?</p>
            </div>
            <div style={{ padding: 'var(--spacing-large)', backgroundColor: 'var(--colors-surface-secondary)', borderRadius: 'var(--borders-radius-large)', alignSelf: 'flex-start', maxWidth: '80%' }}>
              <p style={{ margin: 0, fontWeight: 'var(--typography-font-weight-medium)' }}>אתה:</p>
              <p style={{ margin: 'var(--spacing-small) 0 0 0', color: 'var(--colors-text-default)' }}>מה ההבדל בין ריצוף גרניט פורצלן לקרמיקה?</p>
            </div>
          </div>
        </PageLayout>
      </MemoryRouter>
    </DoronnahumTheme>
  );
};
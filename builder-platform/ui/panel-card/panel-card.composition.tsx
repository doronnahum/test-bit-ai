import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { PanelCard } from './panel-card.js';

// --- Icon Components ---

const CalculatorIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
    <line x1="8" y1="6" x2="16" y2="6"></line>
    <line x1="12" y1="10" x2="12" y2="18"></line>
    <line x1="8" y1="14" x2="16" y2="14"></line>
  </svg>
);

const DocumentIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const AiConsultantIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    <path d="m12 6-.22 .48a2.6 2.6 0 0 1-1.06 1.06L10.25 8l.47.22c.4.18.7.5.88.9l.22.48.22-.48a2.6 2.6 0 0 1 1.06-1.06L13.75 8l-.47-.22a2.6 2.6 0 0 1-.88-.9Z"></path>
  </svg>
);

const ReportIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="20" x2="12" y2="10"></line>
    <line x1="18" y1="20" x2="18" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="16"></line>
  </svg>
);


// --- Action Button Component ---

const ActionButton = ({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  const buttonStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px',
    border: 'none',
    borderRadius: 'var(--borders-radius-medium)',
    backgroundColor: 'var(--colors-primary)',
    color: 'var(--colors-text-inverse)',
    fontFamily: 'var(--typography-font-family)',
    fontSize: 'var(--typography-sizes-body-default)',
    fontWeight: 'var(--typography-font-weight-semi-bold)',
    cursor: 'var(--interactions-cursor-pointer)',
    textAlign: 'center',
    transition: `background-color var(--interactions-transitions-duration-fast)`,
  };

  return <button style={buttonStyle} {...props}>{children}</button>;
};

// --- Compositions ---

export const BasicPanelCard = () => (
  <DoronnahumTheme>
    <MockProvider>
      <div style={{ padding: '32px', maxWidth: '400px', backgroundColor: 'var(--colors-surface-background)' }}>
        <PanelCard
          icon={<CalculatorIcon />}
          title="Quick Estimate"
          description="Answer a few basic questions to get a preliminary cost estimate based on market-standard templates."
          action={<ActionButton>Start Now</ActionButton>}
        />
      </div>
    </MockProvider>
  </DoronnahumTheme>
);

export const DashboardPanelCards = () => (
  <DoronnahumTheme>
    <MockProvider>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', padding: '32px', direction: 'rtl', backgroundColor: 'var(--colors-surface-background)' }}>
        <PanelCard
          icon={<CalculatorIcon />}
          title="מסלול מהיר: אומדן ראשוני"
          description="ענו על 3-5 שאלות בסיסיות וקבלו אומדן עלויות מהיר, המבוסס על מפרט סטנדרטי ומקובל בשוק."
          action={<ActionButton>התחילו עכשיו</ActionButton>}
        />
        <PanelCard
          icon={<DocumentIcon />}
          title="מסלול מפורט: מפרט מושכל"
          description="בנו את המפרט המלא שלכם דרך שיחה מודרכת, עם הבנת ההשפעות התקציביות של כל בחירה."
          action={<ActionButton>בנו מפרט מפורט</ActionButton>}
        />
        <PanelCard
          icon={<AiConsultantIcon />}
          title="יועץ AI זמין לשירותכם"
          description="בכל שלב בתהליך, תוכלו להתייעץ עם יועץ ה-AI לקבלת מידע נוסף, יתרונות, וחסרונות."
          action={<ActionButton>שוחחו עם היועץ</ActionButton>}
        />
        <PanelCard
          icon={<ReportIcon />}
          title="הפקת דוחות וקבצים"
          description="בסוף התהליך, קבלו מפרט עבודה מלא, אומדן עלויות מפורט, ודוח הסברים. שתפו והדפיסו."
          action={<ActionButton>צפו בדוח לדוגמה</ActionButton>}
        />
      </div>
    </MockProvider>
  </DoronnahumTheme>
);
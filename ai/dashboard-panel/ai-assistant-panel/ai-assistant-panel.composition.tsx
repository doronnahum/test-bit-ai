import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Button } from '@doronnahum/design.actions.button';
import { PanelCard } from '@doronnahum/builder-platform.ui.panel-card';
import { AiAssistantPanel } from './ai-assistant-panel.js';

const CalculatorIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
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
    width="32"
    height="32"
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

export const BasicAiAssistantPanel = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div
          style={{
            padding: '32px',
            maxWidth: '400px',
            backgroundColor: 'var(--colors-surface-background)',
          }}
        >
          <AiAssistantPanel />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const AiAssistantPanelInDashboard = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            padding: '32px',
            direction: 'rtl',
            backgroundColor: 'var(--colors-surface-background)',
          }}
        >
          <PanelCard
            icon={<CalculatorIcon />}
            title="מסלול מהיר: אומדן ראשוני"
            description="ענו על 3-5 שאלות בסיסיות וקבלו אומדן עלויות מהיר, המבוסס על מפרט סטנדרטי ומקובל בשוק."
            action={
              <Button appearance="secondary" style={{ width: '100%' }}>
                התחילו עכשיו
              </Button>
            }
          />
          <AiAssistantPanel />
          <PanelCard
            icon={<DocumentIcon />}
            title="מסלול מפורט: מפרט מושכל"
            description="בנו את המפרט המלא שלכם דרך שיחה מודרכת, עם הבנת ההשפעות התקציביות של כל בחירה."
            action={
              <Button appearance="secondary" style={{ width: '100%' }}>
                בנו מפרט מפורט
              </Button>
            }
          />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};
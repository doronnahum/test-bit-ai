import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { AiAdviceButton } from './ai-advice-button.js';

const CompositionWrapper = ({ children, isRtl = false }: { children: React.ReactNode; isRtl?: boolean }) => (
  <MockProvider>
    <DoronnahumTheme initialDirection={isRtl ? 'rtl' : 'ltr'}>
      <div style={{ padding: '32px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '150px' }}>
        {children}
      </div>
    </DoronnahumTheme>
  </MockProvider>
);

export const DefaultAiAdviceButton = () => {
  return (
    <CompositionWrapper>
      <AiAdviceButton
        topic="Finishing Materials"
        onClick={(topic) => alert(`AI advice requested for: ${topic}`)}
      />
    </CompositionWrapper>
  );
};

export const LocalizedAiAdviceButton = () => {
  return (
    <CompositionWrapper isRtl>
      <AiAdviceButton
        topic="ריצוף וחיפוי"
        label="שאל את יועץ ה-AI"
        tooltipContent="קבל מידע נוסף, יתרונות, חסרונות ומשמעויות של בחירה זו מיועץ הבינה המלאכותית."
        onClick={(topic) => alert(`ייעוץ AI נדרש עבור: ${topic}`)}
      />
    </CompositionWrapper>
  );
};

export const LoadingAiAdviceButton = () => {
  return (
    <CompositionWrapper isRtl>
      <AiAdviceButton
        topic="מערכות מיזוג אוויר"
        label="שאל את יועץ ה-AI"
        tooltipContent="היועץ חושב... בקרוב תקבל תשובה."
        loading={true}
      />
    </CompositionWrapper>
  );
};
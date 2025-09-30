import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { CtaButton } from './cta-button.js';

const CompositionsWrapper = ({ children }: { children: React.ReactNode }) => (
  <DoronnahumTheme>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '50px',
        gap: '50px',
      }}
    >
      {children}
    </div>
  </DoronnahumTheme>
);

export const BasicCtaButton = () => {
  const handleClick = () => {
    // eslint-disable-next-line no-alert
    alert('Button Clicked!');
  };

  return (
    <MemoryRouter>
      <CompositionsWrapper>
        <CtaButton onClick={handleClick}>התחל תכנון עכשיו</CtaButton>
      </CompositionsWrapper>
    </MemoryRouter>
  );
};

export const CtaButtonAsLink = () => {
  return (
    <MemoryRouter>
      <CompositionsWrapper>
        <CtaButton href="/wizard">קבל אומדן ראשוני</CtaButton>
      </CompositionsWrapper>
    </MemoryRouter>
  );
};

export const DisabledCtaButton = () => {
  return (
    <MemoryRouter>
      <CompositionsWrapper>
        <CtaButton disabled>נדרש למלא פרטים נוספים</CtaButton>
      </CompositionsWrapper>
    </MemoryRouter>
  );
};
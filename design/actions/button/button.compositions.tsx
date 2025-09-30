import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Button } from './button.js';

const CompositionsWrapper = ({ children }: { children: React.ReactNode }) => (
  <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
    {children}
  </div>
);

const ButtonsGroup = ({ children }: { children: React.ReactNode }) => (
    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        {children}
    </div>
);


export const ButtonAppearances = () => {
  return (
    <DoronnahumTheme>
      <MemoryRouter>
        <CompositionsWrapper>
            <ButtonsGroup>
                <Button appearance="primary">התחל תכנון</Button>
                <Button appearance="secondary">שמור שינויים</Button>
                <Button appearance="tertiary">בטל</Button>
            </ButtonsGroup>
        </CompositionsWrapper>
      </MemoryRouter>
    </DoronnahumTheme>
  );
};

export const DisabledButtons = () => {
    return (
      <DoronnahumTheme>
        <MemoryRouter>
            <CompositionsWrapper>
                <ButtonsGroup>
                    <Button appearance="primary" disabled>התחל תכנון</Button>
                    <Button appearance="secondary" disabled>שמור שינויים</Button>
                    <Button appearance="tertiary" disabled>בטל</Button>
                </ButtonsGroup>
            </CompositionsWrapper>
        </MemoryRouter>
      </DoronnahumTheme>
    );
};

export const ButtonAsLink = () => {
    return (
      <DoronnahumTheme>
        <MemoryRouter>
            <CompositionsWrapper>
                <ButtonsGroup>
                    <Button appearance="primary" href="/wizard">
                        התחל אומדן (קישור פנימי)
                    </Button>
                    <Button appearance="tertiary" href="https://www.google.com" external>
                        למידע נוסף (קישור חיצוני)
                    </Button>
                </ButtonsGroup>
            </CompositionsWrapper>
        </MemoryRouter>
      </DoronnahumTheme>
    );
};
import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Spinner } from './spinner.js';

const CompositionContainer = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 'var(--spacing-large)',
      height: '150px',
      ...style
    }}
  >
    {children}
  </div>
);

export const BasicSpinner = () => {
  return (
    <DoronnahumTheme>
      <CompositionContainer>
        <Spinner />
      </CompositionContainer>
    </DoronnahumTheme>
  );
};

export const LargeSpinner = () => {
  return (
    <DoronnahumTheme>
      <CompositionContainer>
        <Spinner style={{ width: '80px', height: '80px', borderWidth: '8px' }} />
      </CompositionContainer>
    </DoronnahumTheme>
  );
};

export const SpinnerWithLoadingText = () => {
  return (
    <DoronnahumTheme>
      <CompositionContainer>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-default)', fontFamily: 'var(--typography-font-family)', fontSize: 'var(--typography-sizes-body-large)', color: 'var(--colors-text-default)' }}>
          <Spinner />
          <span>מחשב אומדן...</span>
        </div>
      </CompositionContainer>
    </DoronnahumTheme>
  );
};
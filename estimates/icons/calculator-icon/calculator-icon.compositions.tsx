import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { CalculatorIcon } from './calculator-icon.js';

const containerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  padding: '32px',
  alignItems: 'flex-start',
  backgroundColor: 'var(--colors-surface-background)',
  color: 'var(--colors-text-default)',
  fontFamily: 'var(--typography-font-family)',
};

const groupStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
};

const titleStyles: React.CSSProperties = {
  fontSize: 'var(--typography-sizes-heading-h5)',
  marginBottom: '16px',
  borderBottom: '1px solid var(--borders-default-color)',
  paddingBottom: '8px',
  width: '100%',
};

export const BasicCalculatorIcon = () => {
  return (
    <MockProvider noRouter>
      <DoronnahumTheme>
        <div style={containerStyles}>
          <h2 style={titleStyles}>Basic Icon</h2>
          <div style={groupStyles}>
            <CalculatorIcon />
            <span>Default Calculator Icon (24px)</span>
          </div>
        </div>
      </DoronnahumTheme>
    </MockProvider>
  );
};

export const SizedCalculatorIcons = () => {
  return (
    <MockProvider noRouter>
      <DoronnahumTheme>
        <div style={containerStyles}>
          <h2 style={titleStyles}>Sized Icons</h2>
          <div style={groupStyles}>
            <CalculatorIcon size={16} />
            <CalculatorIcon size={32} />
            <CalculatorIcon size={48} />
            <CalculatorIcon size="4rem" />
          </div>
        </div>
      </DoronnahumTheme>
    </MockProvider>
  );
};

export const ColoredCalculatorIcons = () => {
  return (
    <MockProvider noRouter>
      <DoronnahumTheme>
        <div style={containerStyles}>
          <h2 style={titleStyles}>Colored Icons</h2>
          <div style={groupStyles}>
            <CalculatorIcon fill="var(--colors-primary)" />
            <CalculatorIcon fill="var(--colors-status-positive)" />
            <CalculatorIcon fill="var(--colors-status-negative)" />
            <CalculatorIcon fill="var(--colors-status-info)" />
          </div>
        </div>
      </DoronnahumTheme>
    </MockProvider>
  );
};
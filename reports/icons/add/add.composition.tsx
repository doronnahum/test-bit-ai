import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Add } from './add.js';

// Helper styles for layout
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
  margin: 0,
  marginBottom: '16px',
  borderBottom: '1px solid var(--borders-default-color)',
  paddingBottom: '8px',
  width: '100%',
};

export const BasicAddIcon = () => {
  return (
    <MockProvider>
      <DoronnahumTheme>
        <div style={containerStyles}>
          <h2 style={titleStyles}>Basic Add Icon</h2>
          <div style={groupStyles}>
            <Add />
            <span>Default add icon (24px)</span>
          </div>
        </div>
      </DoronnahumTheme>
    </MockProvider>
  );
};

export const SizedAddIcons = () => {
  return (
    <MockProvider>
      <DoronnahumTheme>
        <div style={containerStyles}>
          <h2 style={titleStyles}>Sized Add Icons</h2>
          <div style={groupStyles}>
            <Add size={16} />
            <Add size={24} />
            <Add size={48} />
            <Add size="3rem" />
          </div>
        </div>
      </DoronnahumTheme>
    </MockProvider>
  );
};

export const ColoredAddIcons = () => {
  return (
    <MockProvider>
      <DoronnahumTheme>
        <div style={containerStyles}>
          <h2 style={titleStyles}>Colored Add Icons</h2>
          <div style={groupStyles}>
            <Add fill="var(--colors-primary)" />
            <Add fill="var(--colors-status-positive)" />
            <Add fill="var(--colors-status-negative)" />
            <Add fill="var(--colors-status-info)" />
          </div>
        </div>
      </DoronnahumTheme>
    </MockProvider>
  );
};

export const ClickableAddIcon = () => {
  return (
    <MockProvider>
      <DoronnahumTheme>
        <div style={containerStyles}>
          <h2 style={titleStyles}>Clickable Add Icon</h2>
          <div style={groupStyles}>
            <Add
              size={32}
              onClick={() => alert('Add icon clicked!')}
              fill="var(--colors-primary)"
            />
            <span>Click the add icon to trigger an alert.</span>
          </div>
        </div>
      </DoronnahumTheme>
    </MockProvider>
  );
};
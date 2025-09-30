import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { PlusIcon } from './plus-icon.js';

const containerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  padding: '32px',
  alignItems: 'flex-start',
  backgroundColor: 'var(--colors-surface-background)',
  color: 'var(--colors-text-default)',
};

const groupStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  fontFamily: 'var(--typography-font-family)',
};

const titleStyles: React.CSSProperties = {
  fontFamily: 'var(--typography-font-family)',
  fontSize: 'var(--typography-sizes-heading-h5)',
  marginBottom: '16px',
  borderBottom: '1px solid var(--borders-default-color)',
  paddingBottom: '8px',
  width: '100%',
};

export const BasicPlusIcon = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h3 style={titleStyles}>Default Plus Icon</h3>
        <div style={groupStyles}>
          <PlusIcon />
          <span>Default plus icon (24px)</span>
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const SizedPlusIcons = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h3 style={titleStyles}>Sized Plus Icons</h3>
        <div style={groupStyles}>
          <PlusIcon size={16} />
          <span>16px</span>
          <PlusIcon size={24} />
          <span>24px</span>
          <PlusIcon size={48} />
          <span>48px</span>
          <PlusIcon size="3rem" />
          <span>3rem</span>
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ColoredPlusIcons = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h3 style={titleStyles}>Colored Plus Icons</h3>
        <div style={groupStyles}>
          <PlusIcon fill="var(--colors-primary)" />
          <PlusIcon fill="var(--colors-status-positive)" />
          <PlusIcon fill="var(--colors-status-negative)" />
          <PlusIcon fill="var(--colors-status-warning)" />
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ClickablePlusIcon = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h3 style={titleStyles}>Clickable Plus Icon</h3>
        <div style={groupStyles}>
          <PlusIcon
            size={32}
            onClick={() => alert('Add action triggered!')}
            fill="var(--colors-primary)"
          />
          <span>Click the icon to trigger an alert.</span>
        </div>
      </div>
    </DoronnahumTheme>
  );
};
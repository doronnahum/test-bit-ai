import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { AddIcon } from './add-icon.js';

const containerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  padding: '32px',
  fontFamily: 'var(--typography-font-family)',
  color: 'var(--colors-text-default)',
  backgroundColor: 'var(--colors-surface-background)',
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

export const BasicAddIcon = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Default Add Icon</h2>
        <div style={groupStyles}>
          <AddIcon />
          <span>Default add icon (24px)</span>
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const SizedAddIcons = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Sized Add Icons</h2>
        <div style={groupStyles}>
          <AddIcon size={16} />
          <AddIcon size={24} />
          <AddIcon size={32} />
          <AddIcon size="3rem" />
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ColoredAddIcons = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Colored Add Icons</h2>
        <div style={groupStyles}>
          <AddIcon fill="var(--colors-primary)" />
          <AddIcon fill="var(--colors-status-positive)" />
          <AddIcon fill="var(--colors-status-info)" />
          <AddIcon fill="var(--colors-secondary)" />
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ClickableAddIcon = () => {
  const handleClick = () => {
    if (typeof window !== 'undefined') {
      // eslint-disable-next-line no-alert
      window.alert('Icon clicked!');
    }
  };

  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Clickable Add Icon</h2>
        <div style={groupStyles}>
          <AddIcon
            size={32}
            onClick={handleClick}
            fill="var(--colors-primary)"
          />
          <span>Click the add icon to trigger an alert.</span>
        </div>
      </div>
    </DoronnahumTheme>
  );
};
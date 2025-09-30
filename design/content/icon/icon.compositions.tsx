import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Icon } from './icon.js';

const containerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  padding: '32px',
  alignItems: 'flex-start',
  backgroundColor: 'var(--colors-surface-background)',
  color: 'var(--colors-text-default)'
};

const groupStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
};

const titleStyles: React.CSSProperties = {
    fontFamily: 'var(--typography-font-family)',
    fontSize: 'var(--typography-sizes-heading-h5)',
    marginBottom: '16px',
    borderBottom: '1px solid var(--borders-default-color)',
    paddingBottom: '8px',
    width: '100%'
}

export const BasicIcon = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Basic Icon</h2>
        <div style={groupStyles}>
          <Icon>
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </Icon>
          <span>Default checkmark icon (24px)</span>
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const SizedIcons = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Sized Icons</h2>
        <div style={groupStyles}>
          <Icon size={16}>
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </Icon>
          <Icon size={24}>
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </Icon>
          <Icon size={48}>
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </Icon>
          <Icon size="4rem">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </Icon>
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ColoredIcons = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Colored Icons</h2>
        <div style={groupStyles}>
          <Icon fill="var(--colors-primary)">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </Icon>
          <Icon fill="var(--colors-status-positive)">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </Icon>
          <Icon fill="var(--colors-status-negative)">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </Icon>
          <Icon fill="var(--colors-status-warning)">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </Icon>
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ClickableIcon = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Clickable Icon</h2>
        <div style={groupStyles}>
          <Icon
            size={32}
            onClick={() => alert('Icon clicked!')}
            fill="var(--colors-primary)"
          >
            <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69-.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2 3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z" />
          </Icon>
          <span>Click the settings icon to trigger an alert.</span>
        </div>
      </div>
    </DoronnahumTheme>
  );
};
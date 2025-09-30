import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { ListBulletIcon } from './list-bullet-icon.js';

const wrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  padding: '32px',
  backgroundColor: 'var(--colors-surface-background)',
  color: 'var(--colors-text-default)',
  fontFamily: 'var(--typography-font-family)',
};

const groupStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
};

const titleStyle: React.CSSProperties = {
  fontSize: 'var(--typography-sizes-heading-h5)',
  borderBottom: '1px solid var(--borders-default-color)',
  paddingBottom: '8px',
  width: '100%',
};

export const BasicListBulletIcon = () => (
  <DoronnahumTheme>
    <div style={wrapperStyle}>
      <h2 style={titleStyle}>Default Icon</h2>
      <div style={groupStyle}>
        <ListBulletIcon />
        <span>Default List Bullet Icon (24px)</span>
      </div>
    </div>
  </DoronnahumTheme>
);

export const SizedListBulletIcons = () => (
  <DoronnahumTheme>
    <div style={wrapperStyle}>
      <h2 style={titleStyle}>Sized Icons</h2>
      <div style={groupStyle}>
        <ListBulletIcon size={16} />
        <ListBulletIcon size={32} />
        <ListBulletIcon size={48} />
        <span>Icons with different sizes (16, 32, 48px)</span>
      </div>
    </div>
  </DoronnahumTheme>
);

export const ColoredListBulletIcons = () => (
  <DoronnahumTheme>
    <div style={wrapperStyle}>
      <h2 style={titleStyle}>Colored Icons</h2>
      <div style={groupStyle}>
        <ListBulletIcon fill="var(--colors-primary)" />
        <ListBulletIcon fill="var(--colors-status-positive)" />
        <ListBulletIcon fill="var(--colors-status-negative)" />
        <ListBulletIcon fill="var(--colors-text-secondary)" />
        <span>Icons with different fill colors from the theme</span>
      </div>
    </div>
  </DoronnahumTheme>
);
import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Badge, type BadgeColor } from './badge.js';

const InfoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const CompositionWrapper = ({ children, title }) => (
  <DoronnahumTheme>
    <div
      style={{
        padding: 'var(--spacing-large)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-large)',
        backgroundColor: 'var(--colors-surface-background)',
        minHeight: '100px',
      }}
    >
      <h3
        style={{
          fontFamily: 'var(--typography-font-family)',
          fontSize: 'var(--typography-sizes-heading-h5)',
          color: 'var(--colors-text-default)',
          margin: 0,
        }}
      >
        {title}
      </h3>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 'var(--spacing-default)',
        }}
      >
        {children}
      </div>
    </div>
  </DoronnahumTheme>
);

export const BadgeVariants = () => (
  <CompositionWrapper title="Badge Variants">
    <Badge label="חסכוני" variant="default" color="economical" />
    <Badge label="סטנדרט" variant="subtle" color="standard" />
    <Badge label="איכותי" variant="outline" color="quality" />
    <Badge label="פרימיום" variant="ghost" color="premium" />
  </CompositionWrapper>
);

export const BadgeColors = () => {
  const colors: BadgeColor[] = [
    'primary',
    'secondary',
    'positive',
    'negative',
    'warning',
    'info',
    'economical',
    'standard',
    'quality',
    'premium',
  ];
  const labels = {
    primary: 'ראשי',
    secondary: 'משני',
    positive: 'מאושר',
    negative: 'נדחה',
    warning: 'אזהרה',
    info: 'מידע',
    economical: 'חסכוני',
    standard: 'סטנדרט',
    quality: 'איכותי',
    premium: 'פרימיום',
  };

  return (
    <CompositionWrapper title="Badge Colors">
      {colors.map((color) => (
        <Badge key={color} label={labels[color]} color={color} />
      ))}
    </CompositionWrapper>
  );
};

export const BadgeSizesAndIcons = () => (
  <CompositionWrapper title="Badge Sizes and Icons">
    <Badge label="קטן" size="small" />
    <Badge label="בינוני" size="medium" />
    <Badge label="גדול" size="large" />
    <Badge label="מידע" size="medium" color="info" icon={<InfoIcon />} />
    <Badge label="מאושר" size="large" color="positive" icon={<InfoIcon />} />
  </CompositionWrapper>
);
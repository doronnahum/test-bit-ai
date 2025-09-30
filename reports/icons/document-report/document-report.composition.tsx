import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { DocumentReport } from './document-report.js';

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

export const BasicDocumentReportIcon = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Basic Icon</h2>
        <div style={groupStyles}>
          <DocumentReport />
          <span>Default document report icon (24px)</span>
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const SizedDocumentReportIcons = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Sized Icons</h2>
        <div style={groupStyles}>
          <DocumentReport size={16} />
          <DocumentReport size={24} />
          <DocumentReport size={48} />
          <DocumentReport size="3rem" />
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ColoredDocumentReportIcons = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Colored Icons</h2>
        <div style={groupStyles}>
          <DocumentReport fill="var(--colors-primary)" />
          <DocumentReport fill="var(--colors-status-positive)" />
          <DocumentReport fill="var(--colors-status-negative)" />
          <DocumentReport fill="var(--colors-status-info)" />
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ClickableDocumentReportIcon = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <h2 style={titleStyles}>Clickable Icon</h2>
        <div style={groupStyles}>
          <DocumentReport
            size={32}
            onClick={() => alert('Generating final report...')}
            style={{ cursor: 'var(--interactions-cursor-pointer)' }}
            fill="var(--colors-primary-hover)"
          />
          <span>Click the icon to generate a report.</span>
        </div>
      </div>
    </DoronnahumTheme>
  );
};
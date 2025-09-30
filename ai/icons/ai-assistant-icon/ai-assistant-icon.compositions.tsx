import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { AiAssistantIcon } from './ai-assistant-icon.js';

const compositionStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  padding: '32px',
  backgroundColor: 'var(--colors-surface-background)',
};

const groupStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  fontFamily: 'var(--typography-font-family)',
  color: 'var(--colors-text-default)',
};

const titleStyles: React.CSSProperties = {
    fontFamily: 'var(--typography-font-family)',
    fontSize: 'var(--typography-sizes-heading-h5)',
    color: 'var(--colors-text-default)',
    marginBottom: '16px',
    borderBottom: '1px solid var(--borders-default-color)',
    paddingBottom: '8px',
    width: '100%'
};

export const BasicAiAssistantIcon = () => (
  <MockProvider>
    <DoronnahumTheme>
      <div style={compositionStyles}>
        <h2 style={titleStyles}>Basic AI Assistant Icon</h2>
        <div style={groupStyles}>
          <AiAssistantIcon />
          <span>Default AI Assistant Icon (24px)</span>
        </div>
      </div>
    </DoronnahumTheme>
  </MockProvider>
);

export const SizedAiAssistantIcons = () => (
  <MockProvider>
    <DoronnahumTheme>
      <div style={compositionStyles}>
        <h2 style={titleStyles}>Sized AI Assistant Icons</h2>
        <div style={groupStyles}>
          <AiAssistantIcon size={16} />
          <AiAssistantIcon size={32} />
          <AiAssistantIcon size={48} />
          <AiAssistantIcon size="4rem" />
        </div>
      </div>
    </DoronnahumTheme>
  </MockProvider>
);

export const ColoredAiAssistantIcons = () => (
  <MockProvider>
    <DoronnahumTheme>
      <div style={compositionStyles}>
        <h2 style={titleStyles}>Colored AI Assistant Icons</h2>
        <div style={groupStyles}>
          <AiAssistantIcon fill="var(--colors-primary)" />
          <AiAssistantIcon fill="var(--colors-status-info)" />
          <AiAssistantIcon fill="var(--colors-status-positive)" />
          <AiAssistantIcon fill="var(--colors-finish-level-premium)" />
        </div>
      </div>
    </DoronnahumTheme>
  </MockProvider>
);

export const ClickableAiAssistantIcon = () => (
  <MockProvider>
    <DoronnahumTheme>
       <div style={compositionStyles}>
        <h2 style={titleStyles}>Clickable AI Assistant Icon</h2>
        <div style={groupStyles}>
          <AiAssistantIcon
            size={32}
            onClick={() => alert('AI Assistant Activated!')}
            style={{ cursor: 'var(--interactions-cursor-pointer)' }}
          />
          <span>Click the icon to trigger an alert.</span>
        </div>
      </div>
    </DoronnahumTheme>
  </MockProvider>
);
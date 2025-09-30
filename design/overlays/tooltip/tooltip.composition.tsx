import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Tooltip } from './tooltip.js';

const containerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '80px',
  padding: '80px',
  minHeight: '400px',
  fontFamily: 'var(--typography-font-family)',
  color: 'var(--colors-text-default)',
  background: 'var(--colors-surface-background)',
};

const positionsContainerStyles: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '120px',
  width: '100%',
};

const triggerElementStyles: React.CSSProperties = {
  padding: '8px 16px',
  border: '1px dashed var(--borders-default-color)',
  borderRadius: 'var(--borders-radius-medium)',
  background: 'var(--colors-surface-primary)',
  color: 'var(--colors-text-default)',
};

export const BasicTooltip = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <Tooltip content="This is a simple tooltip.">
          <span style={triggerElementStyles}>Hover Over Me</span>
        </Tooltip>
      </div>
    </DoronnahumTheme>
  );
};

export const TooltipWithDifferentPositions = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <div style={positionsContainerStyles}>
          <Tooltip content="Tooltip on the left." position="left">
            <span style={triggerElementStyles}>Left</span>
          </Tooltip>

          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}
          >
            <Tooltip content="Tooltip on the top." position="top">
              <span style={triggerElementStyles}>Top</span>
            </Tooltip>
            <Tooltip content="Tooltip on the bottom." position="bottom">
              <span style={triggerElementStyles}>Bottom</span>
            </Tooltip>
          </div>

          <Tooltip content="Tooltip on the right." position="right">
            <span style={triggerElementStyles}>Right</span>
          </Tooltip>
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const TooltipWithLongerContent = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <Tooltip
          content="An initial estimate helps reduce uncertainty and serves as a significant decision-making tool. Each item is associated with a cost range according to the finish level."
          position="bottom"
        >
          <span style={triggerElementStyles}>Why an initial estimate?</span>
        </Tooltip>
      </div>
    </DoronnahumTheme>
  );
};
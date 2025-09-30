import React from 'react';
import { TokenViewer } from '@bitdesign/sparks.sparks-theme';
import { DoronnahumTheme } from './doronnahum-theme.js';
import { useTheme } from './doronnahum-theme-provider.js';
import { useThemeController } from './theme-controller.js';

// Helper component to show theme controls and custom token usage
function ThemeDemo() {
  const theme = useTheme();
  const { toggleTheme, toggleDirection, themeMode, direction } = useThemeController();

  const containerStyle: React.CSSProperties = {
    padding: '24px',
    textAlign: 'center',
    fontFamily: theme.typography.fontFamily,
    borderBottom: `1px solid ${theme.borders.default.color}`,
    marginBottom: '24px',
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: theme.colors.primary.default,
    color: theme.colors.text.inverse,
    border: 'none',
    padding: '10px 20px',
    margin: '0 8px',
    borderRadius: theme.borders.radius.medium,
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: theme.typography.sizes.body.default,
    fontWeight: theme.typography.fontWeight.medium,
    transition: `background-color ${theme.interactions.transitions.duration.fast} ${theme.interactions.transitions.easing.easeInOut}`,
  };

  const finishLevelContainer: React.CSSProperties = {
    marginTop: '24px',
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  };

  const finishLevelBox = (color: string): React.CSSProperties => ({
    backgroundColor: color,
    padding: '16px',
    borderRadius: theme.borders.radius.medium,
    color: '#212529', // Hardcoded dark color for good contrast on various backgrounds
    width: '130px',
    textAlign: 'center',
    textTransform: 'capitalize',
    fontWeight: theme.typography.fontWeight.medium,
    boxShadow: theme.effects.shadows.small,
  });

  return (
    <div style={containerStyle}>
      <h2 style={{ fontSize: theme.typography.sizes.heading.h2, fontWeight: theme.typography.fontWeight.bold, margin: '0 0 16px' }}>
        בחינת ערכת נושא
      </h2>
      <p style={{ color: theme.colors.text.secondary, margin: '0 0 24px' }}>
        מצב נוכחי: {themeMode === 'light' ? 'בהיר' : 'כהה'} | כיוון: {direction.toUpperCase()}
      </p>
      <div>
        <button style={buttonStyle} onClick={toggleTheme}>שנה מצב תצוגה</button>
        <button style={buttonStyle} onClick={toggleDirection}>שנה כיוון טקסט</button>
      </div>
      <h3 style={{ fontSize: theme.typography.sizes.heading.h4, marginTop: '32px', marginBottom: '16px' }}>
        רמות גימור
      </h3>
      <div style={finishLevelContainer}>
        {Object.entries(theme.colors.finishLevel).map(([level, color]) => (
          <div key={level} style={finishLevelBox(color)}>
            {level === 'economical' ? 'חסכוני' : level === 'standard' ? 'סטנדרט' : level === 'quality' ? 'איכותי' : 'פרימיום'}
          </div>
        ))}
      </div>
    </div>
  );
}


// A private component to render both the demo and the token viewer
function ViewTokens() {
  const theme = useTheme();
  return (
    <div>
      <ThemeDemo />
      <TokenViewer theme={theme} />
    </div>
  );
}

export const LightTheme = () => {
  return (
    <DoronnahumTheme>
      <ViewTokens />
    </DoronnahumTheme>
  );
};

export const DarkTheme = () => {
  return (
    <DoronnahumTheme initialTheme='dark'>
      <ViewTokens />
    </DoronnahumTheme>
  );
};

export const LightThemeLTR = () => {
  return (
    <DoronnahumTheme initialDirection='ltr'>
      <ViewTokens />
    </DoronnahumTheme>
  );
};
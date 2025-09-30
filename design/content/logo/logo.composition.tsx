import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Logo } from './logo.js';

const containerStyles: React.CSSProperties = {
  padding: '32px',
  backgroundColor: 'var(--colors-surface-background)',
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  alignItems: 'flex-start',
};

export const BasicLogo = () => {
  return (
    <DoronnahumTheme>
      <MemoryRouter>
        <div style={containerStyles}>
          <Logo />
        </div>
      </MemoryRouter>
    </DoronnahumTheme>
  );
};

export const LogoWithSlogan = () => {
  return (
    <DoronnahumTheme>
      <MemoryRouter>
        <div style={containerStyles}>
          <Logo name="Acme Build" slogan="Plan. Build. Succeed." />
        </div>
      </MemoryRouter>
    </DoronnahumTheme>
  );
};

export const CustomImageLogo = () => {
  return (
    <DoronnahumTheme>
      <MemoryRouter>
        <div style={containerStyles}>
          <Logo
            name="BlueWave"
            slogan="Riding the Digital Tide"
            src="https://images.unsplash.com/photo-1633544325196-bcf8bf81ead0?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG1pbmltYWxpc3QlMjBsb2dvJTIwZGVzaWdufGVufDF8Mnx8Ymx1ZXwxNzU5MTY2MzI2fDA&ixlib=rb-4.1.0"
            logoSize={40}
          />
        </div>
      </MemoryRouter>
    </DoronnahumTheme>
  );
};

export const MinimalAndLargeLogo = () => {
  return (
    <DoronnahumTheme>
      <MemoryRouter>
        <div style={{ ...containerStyles, flexDirection: 'row', alignItems: 'center' }}>
          <Logo
            minimal
            src="https://images.unsplash.com/photo-1700587085877-733fe66eef0e?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw1fHxhYnN0cmFjdCUyMG1pbmltYWxpc3QlMjBsb2dvJTIwZGVzaWdufGVufDF8Mnx8Ymx1ZXwxNzU5MTY2MzI2fDA&ixlib=rb-4.1.0"
            logoSize={48}
          />
          <Logo
            name="QuantumLeap"
            slogan="AI-Powered Solutions"
            logoSize={56}
          />
        </div>
      </MemoryRouter>
    </DoronnahumTheme>
  );
};
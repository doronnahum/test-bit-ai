import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Image } from './image.js';

const containerStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '32px',
  padding: '32px',
  backgroundColor: 'var(--colors-surface-background)',
  minHeight: '100vh',
};

const galleryStyles: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: 'var(--spacing-large)',
};

export const BasicImage = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <div style={{ maxWidth: '600px' }}>
          <Image
            src="https://images.unsplash.com/photo-1582790327915-5dba872d2afb?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxhcmNoaXRlY3R1cmFsJTIwZGVzaWduJTIwcGxhbm5pbmd8ZW58MXwwfHxibHVlfDE3NTkxNjU5Mzl8MA&ixlib=rb-4.1.0"
            alt="Modern building with a wave shaped exterior"
          />
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ArchitecturalPlanImage = () => {
  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <div style={{ maxWidth: '800px' }}>
          <Image
            src="https://images.unsplash.com/photo-1721244654394-36a7bc2da288?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw5fHxhcmNoaXRlY3R1cmFsJTIwZGVzaWduJTIwcGxhbm5pbmd8ZW58MXwwfHxibHVlfDE3NTkxNjU5Mzl8MA&ixlib=rb-4.1.0"
            alt="Blueprint of a villa expansion project design"
            width="800"
          />
        </div>
      </div>
    </DoronnahumTheme>
  );
};

export const ArchitecturalImageGallery = () => {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1502801359384-79179236de27?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw3fHxhcmNoaXRlY3R1cmFsJTIwZGVzaWduJTIwcGxhbm5pbmd8ZW58MXwwfHxibHVlfDE3NTkxNjU5Mzl8MA&ixlib=rb-4.1.0',
      alt: 'Beautiful architectural details of a roof in Osaka',
    },
    {
      src: 'https://images.unsplash.com/photo-1604630739932-d7537e7f0dbd?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw4fHxhcmNoaXRlY3R1cmFsJTIwZGVzaWduJTIwcGxhbm5pbmd8ZW58MXwwfHxibHVlfDE3NTkxNjU5Mzl8MA&ixlib=rb-4.1.0',
      alt: 'Blue and white spiral staircase from a top-down view',
    },
    {
      src: 'https://images.unsplash.com/photo-1721244653652-268631ec049a?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZGVzaWduJTIwcGxhbm5pbmd8ZW58MXwwfHxibHVlfDE3NTkxNjU5Mzl8MA&ixlib=rb-4.1.0',
      alt: 'Architectural plan showing facade and floor plans for six homes',
    },
     {
      src: 'https://images.unsplash.com/photo-1718136370125-3836f53f9709?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw1fHxhcmNoaXRlY3R1cmFsJTIwZGVzaWduJTIwcGxhbm5pbmd8ZW58MXwwfHxibHVlfDE3NTkxNjU5Mzl8MA&ixlib=rb-4.1.0',
      alt: 'A very tall modern building with lots of windows reflecting the sky',
    }
  ];

  return (
    <DoronnahumTheme>
      <div style={containerStyles}>
        <div style={galleryStyles}>
          {images.map((image) => (
            <Image key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
      </div>
    </DoronnahumTheme>
  );
};
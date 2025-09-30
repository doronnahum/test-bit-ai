import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Flex } from './flex.js';
import type { JustifyContent } from './flex.js';

// Helper component for visualization to keep examples clean
const Box = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) => (
  <div
    style={{
      backgroundColor: 'var(--colors-surface-primary)',
      border: `1px solid var(--borders-default-color)`,
      borderRadius: 'var(--borders-radius-medium)',
      padding: 'var(--spacing-large) var(--spacing-xl)',
      color: 'var(--colors-text-default)',
      minWidth: '100px',
      textAlign: 'center',
      ...style,
    }}
  >
    {children}
  </div>
);

export function BasicRowLayout() {
  return (
    <DoronnahumTheme>
      <Flex gap="var(--spacing-large)" style={{ padding: 'var(--spacing-large)' }}>
        <Box>Item 1</Box>
        <Box>Item 2</Box>
        <Box>Item 3</Box>
      </Flex>
    </DoronnahumTheme>
  );
}

export function ColumnLayoutWithAlignment() {
  return (
    <DoronnahumTheme>
      <Flex
        flexDirection="column"
        gap="var(--spacing-large)"
        alignItems="center"
        style={{
          padding: 'var(--spacing-large)',
          backgroundColor: 'var(--colors-surface-background)',
          width: 'fit-content',
          borderRadius: 'var(--borders-radius-large)',
        }}
      >
        <Box>Item 1</Box>
        <Box style={{ alignSelf: 'flex-start' }}>Item 2 (self-aligned start)</Box>
        <Box>Item 3</Box>
      </Flex>
    </DoronnahumTheme>
  );
}

export function JustificationOptions() {
  const justifications: JustifyContent[] = [
    'flex-start',
    'flex-end',
    'center',
    'space-between',
    'space-around',
    'space-evenly',
  ];

  return (
    <DoronnahumTheme>
      <Flex
        flexDirection="column"
        gap="var(--spacing-xl)"
        style={{ padding: 'var(--spacing-large)' }}
      >
        {justifications.map((justify) => (
          <div key={justify}>
            <p
              style={{
                fontFamily: 'var(--typography-font-family)',
                margin: '0 0 var(--spacing-small) 0',
                color: 'var(--colors-text-secondary)',
                fontSize: 'var(--typography-sizes-caption-default)',
              }}
            >
              {`justifyContent: '${justify}'`}
            </p>
            <Flex
              justifyContent={justify}
              style={{
                padding: 'var(--spacing-default)',
                border: '1px dashed var(--borders-default-color)',
                borderRadius: 'var(--borders-radius-medium)',
              }}
            >
              <Box style={{ padding: 'var(--spacing-default)' }}>A</Box>
              <Box style={{ padding: 'var(--spacing-default)' }}>B</Box>
              <Box style={{ padding: 'var(--spacing-default)' }}>C</Box>
            </Flex>
          </div>
        ))}
      </Flex>
    </DoronnahumTheme>
  );
}

const imageUrls = [
  'https://images.unsplash.com/photo-1649880333541-1d4cc41f5000?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFyY2hpdGVjdHVyYWwlMjBncmlkfGVufDF8MHx8Ymx1ZXwxNzU5MTY1OTQ0fDA&ixlib=rb-4.1.0',
  'https://images.unsplash.com/photo-1649690912363-58e651ddab6c?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGFyY2hpdGVjdHVyYWwlMjBncmlkfGVufDF8MHx8Ymx1ZXwxNzU5MTY1OTQ0fDA&ixlib=rb-4.1.0',
  'https://images.unsplash.com/photo-1572205030986-5633fc24afe3?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMGFyY2hpdGVjdHVyYWwlMjBncmlkfGVufDF8MHx8Ymx1ZXwxNzU5MTY1OTQ0fDA&ixlib=rb-4.1.0',
  'https://images.unsplash.com/photo-1467892748361-67bb7c20d06e?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw0fHxhYnN0cmFjdCUyMGFyY2hpdGVjdHVyYWwlMjBncmlkfGVufDF8MHx8Ymx1ZXwxNzU5MTY1OTQ0fDA&ixlib=rb-4.1.0',
];

export function ResponsiveGallery() {
  return (
    <DoronnahumTheme>
      <div
        style={{
          padding: 'var(--spacing-xl)',
          backgroundColor: 'var(--colors-surface-background)',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--typography-font-family)',
            color: 'var(--colors-text-default)',
            textAlign: 'center',
            fontWeight: 'var(--typography-font-weight-regular)',
          }}
        >
          Project Inspiration Gallery
        </h3>
        <Flex
          flexWrap="wrap"
          gap="var(--spacing-large)"
          justifyContent="center"
          style={{ marginTop: 'var(--spacing-large)' }}
        >
          {imageUrls.map((url, index) => (
            <div
              key={index}
              style={{
                flex: '1 1 300px',
                maxWidth: '350px',
                boxShadow: 'var(--effects-shadows-large)',
                borderRadius: 'var(--borders-radius-large)',
                overflow: 'hidden',
              }}
            >
              <img
                src={url}
                alt={`Abstract architecture ${index + 1}`}
                style={{
                  width: '100%',
                  height: '250px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>
          ))}
        </Flex>
      </div>
    </DoronnahumTheme>
  );
}
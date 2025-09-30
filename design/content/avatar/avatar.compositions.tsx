import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Avatar } from './avatar.js';

const FlexContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <div
    style={{
      display: 'flex',
      gap: '24px',
      alignItems: 'center',
      padding: '20px',
      flexWrap: 'wrap',
    }}
  >
    {children}
  </div>
);

export const AvatarVariants = () => {
  return (
    <DoronnahumTheme>
      <FlexContainer>
        <Avatar
          src="https://images.unsplash.com/photo-1521119989659-a83eee488004?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBwb3J0cmFpdHxlbnwxfDF8fGJsdWV8MTc1OTE0MjE3MXww&ixlib=rb-4.1.0"
          alt="Portrait of a man"
          size="large"
        />
        <Avatar name="AI Assistant" size="large" />
        <Avatar size="large" />
      </FlexContainer>
    </DoronnahumTheme>
  );
};

export const AvatarWithImagesInAllSizes = () => {
  const imageUrl =
    'https://images.unsplash.com/photo-1554564200-198b0cd87cf5?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxwZXJzb24lMjBwb3J0cmFpdHxlbnwxfDF8fGJsdWV8MTc1OTE0MjE3MXww&ixlib=rb-4.1.0';
  const altText = 'Woman with colorful balls';

  return (
    <DoronnahumTheme>
      <FlexContainer>
        <Avatar src={imageUrl} alt={altText} size="small" />
        <Avatar src={imageUrl} alt={altText} size="medium" />
        <Avatar src={imageUrl} alt={altText} size="large" />
        <Avatar src={imageUrl} alt={altText} size="xl" />
      </FlexContainer>
    </DoronnahumTheme>
  );
};

export const AvatarWithInitialsInAllSizes = () => {
  return (
    <DoronnahumTheme>
      <FlexContainer>
        <Avatar name="User" size="small" />
        <Avatar name="User" size="medium" />
        <Avatar name="User" size="large" />
        <Avatar name="User" size="xl" />
      </FlexContainer>
    </DoronnahumTheme>
  );
};
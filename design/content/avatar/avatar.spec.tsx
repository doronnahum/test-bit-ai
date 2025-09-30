import React from 'react';
import { render, screen } from '@testing-library/react';
import { Avatar } from './avatar.js';
import styles from './avatar.module.scss';

describe('Avatar', () => {
  it('should render an avatar with an image', () => {
    const src = 'https://example.com/image.jpg';
    const alt = 'Example Image';
    render(<Avatar src={src} alt={alt} />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', src);
    expect(img).toHaveAttribute('alt', alt);
  });

  it('should render an avatar with initials', () => {
    const name = 'John Doe';
    render(<Avatar name={name} />);
    const avatarElement = screen.getByTestId('avatar');
    const initialsElement = avatarElement.querySelector(`.${styles.initials}`);
    expect(initialsElement).toHaveTextContent('JD');
  });

  it('should render a default avatar', () => {
    render(<Avatar />);
    const avatarElement = screen.getByTestId('avatar');
    expect(avatarElement).toBeInTheDocument();
  });
});
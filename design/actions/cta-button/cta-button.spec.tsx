import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { CtaButton } from './cta-button.js';
import styles from './cta-button.module.scss';

describe('CtaButton', () => {
  it('should render children correctly', () => {
    const { container } = render(
      <CtaButton>התחל תכנון</CtaButton>,
    );
    expect(container.querySelector(`.${styles.ctaButton}`)).toHaveTextContent('התחל תכנון');
  });

  it('should call onClick when clicked', () => {
    const onClick = vi.fn();
    const { container } = render(
      <CtaButton onClick={onClick}>התחל תכנון</CtaButton>,
    );
    fireEvent.click(container.querySelector(`.${styles.ctaButton}`) as Element);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should render as a link when href is provided', () => {
    const { container } = render(
      <MemoryRouter>
        <CtaButton href="/test">התחל תכנון</CtaButton>
      </MemoryRouter>,
    );
    const link = container.querySelector(`.${styles.ctaButton}`);
    expect(link).toBeInTheDocument();
    expect(link?.getAttribute('href')).toBe('/test');
  });

  it('should be disabled when disabled is true', () => {
    const { container } = render(
      <CtaButton disabled>התחל תכנון</CtaButton>,
    );
    const button = container.querySelector(`.${styles.ctaButton}`) as HTMLButtonElement;
    expect(button).toBeDisabled();
  });
});
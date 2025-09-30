import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Logo } from './logo.js';
import styles from './logo.module.scss';

describe('Logo Component', () => {
  it('should render the default logo with name "Acme" when no props are provided', () => {
    const { container } = render(
      <MemoryRouter>
        <Logo />
      </MemoryRouter>
    );

    const nameElement = container.querySelector(`.${styles.name}`);
    const logoElement = container.querySelector(`.${styles.logoContainer}`);
    expect(nameElement).toHaveTextContent('Acme');
    expect(logoElement).toContainElement(container.querySelector('svg'));
  });

  it('should render the logo with custom name and slogan', () => {
    const { container } = render(
      <MemoryRouter>
        <Logo name="Custom Brand" slogan="Brand Slogan" />
      </MemoryRouter>
    );

    const nameElement = container.querySelector(`.${styles.name}`);
    const sloganElement = container.querySelector(`.${styles.slogan}`);

    expect(nameElement).toHaveTextContent('Custom Brand');
    expect(sloganElement).toHaveTextContent('Brand Slogan');
  });

  it('should render only the logo when minimal prop is true', () => {
    const { container } = render(
      <MemoryRouter>
        <Logo minimal />
      </MemoryRouter>
    );

    const nameElement = container.querySelector(`.${styles.name}`);

    expect(nameElement).toBeNull();
  });
});
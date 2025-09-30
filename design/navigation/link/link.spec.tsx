import React from 'react';
import { render, fireEvent, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Link, useSearchQuery } from './link.js';
import styles from './link.module.scss';

describe('Link Component', () => {
  it('should render an internal link with correct text and href', () => {
    const { container } = render(
      <MemoryRouter>
        <Link href="/test">Test Link</Link>
      </MemoryRouter>
    );

    const link = container.querySelector(`.${styles.link}`) as HTMLAnchorElement;
    expect(link).toBeInTheDocument();
    expect(link.textContent).toBe('Test Link');
    expect(link.getAttribute('href')).toBe('/test');
  });

  it('should render an external link with correct text and href', () => {
    const { container } = render(
      <MemoryRouter>
        <Link href="https://www.example.com" external>
          External Link
        </Link>
      </MemoryRouter>
    );

    const link = container.querySelector(`.${styles.link}`) as HTMLAnchorElement;
    expect(link).toBeInTheDocument();
    expect(link.textContent).toBe('External Link');
    expect(link.getAttribute('href')).toBe('https://www.example.com');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('should call onClick handler when clicked', () => {
    const onClick = vi.fn();
    const { container } = render(
      <MemoryRouter>
        <Link href="/test" onClick={onClick}>
          Clickable Link
        </Link>
      </MemoryRouter>
    );

    const link = container.querySelector(`.${styles.link}`) as HTMLAnchorElement;
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('useSearchQuery Hook', () => {
  it('should return a URLSearchParams object with correct values', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={['/test?param1=value1&param2=value2']}>
        {children}
      </MemoryRouter>
    );

    const { result } = renderHook(() => useSearchQuery(), { wrapper });

    const searchParams = result.current;
    expect(searchParams.get('param1')).toBe('value1');
    expect(searchParams.get('param2')).toBe('value2');
  });

  it('should return an empty URLSearchParams object when no query parameters are present', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={['/test']}>
        {children}
      </MemoryRouter>
    );
    const { result } = renderHook(() => useSearchQuery(), { wrapper });
    const searchParams = result.current;
    expect(searchParams.toString()).toBe('');
  });
});
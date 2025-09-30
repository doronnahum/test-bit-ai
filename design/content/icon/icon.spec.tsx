import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { Icon } from './icon.js';

describe('Icon', () => {
  it('should render correctly with default props', () => {
    const { container } = render(<Icon><path d="M0 0h24v24H0z" fill="none"/></Icon>);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('width', '24');
    expect(svg).toHaveAttribute('height', '24');
    expect(svg).toHaveAttribute('fill', 'currentColor');
  });

  it('should render icons with different sizes', () => {
    const { container } = render(
      <>
        <Icon size={16}><path d="M0 0h24v24H0z" fill="none"/></Icon>
        <Icon size={32}><path d="M0 0h24v24H0z" fill="none"/></Icon>
      </>
    );
    const svgs = container.querySelectorAll('svg');
    expect(svgs[0]).toHaveAttribute('width', '16');
    expect(svgs[1]).toHaveAttribute('width', '32');
  });

  it('should handle click events', () => {
    const handleClick = vi.fn();
    const { container } = render(
      <Icon onClick={handleClick}>
        <path d="M0 0h24v24H0z" fill="none"/>
      </Icon>
    );
    const svg = container.querySelector('svg');
    if (svg) {
      fireEvent.click(svg);
      expect(handleClick).toHaveBeenCalledTimes(1);
    }
  });

  it('should apply a clickable class when onClick is provided', () => {
    const { container } = render(
      <Icon onClick={() => {}}>
        <path d="M0 0h24v24H0z" fill="none"/>
      </Icon>
    );
    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('clickable');
  });

  it('should not have a clickable class when onClick is not provided', () => {
    const { container } = render(<Icon><path d="M0 0h24v24H0z" fill="none"/></Icon>);
    const svg = container.querySelector('svg');
    expect(svg).not.toHaveClass('clickable');
  });
});
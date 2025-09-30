import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { PlusIcon } from './plus-icon.js';

describe('PlusIcon', () => {
  it('should render the plus icon with the default size', () => {
    render(
      <DoronnahumTheme>
        <PlusIcon />
      </DoronnahumTheme>
    );
    const svgElement = screen.getByRole('img');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '24');
    expect(svgElement).toHaveAttribute('height', '24');
  });

  it('should render the plus icon with a custom size', () => {
    render(
      <DoronnahumTheme>
        <PlusIcon size={32} />
      </DoronnahumTheme>
    );
    const svgElement = screen.getByRole('img');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '32');
    expect(svgElement).toHaveAttribute('height', '32');
  });

  it('should call onClick handler when the icon is clicked', () => {
    const onClick = vi.fn();
    render(
      <DoronnahumTheme>
        <PlusIcon onClick={onClick} />
      </DoronnahumTheme>
    );
    const svgElement = screen.getByRole('img');
    fireEvent.click(svgElement);
    expect(onClick).toHaveBeenCalled();
  });
});
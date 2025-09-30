import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AddIcon } from './add-icon.js';

describe('AddIcon', () => {
  it('should render the AddIcon component with default size', () => {
    const { container } = render(<AddIcon />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '24');
    expect(svgElement).toHaveAttribute('height', '24');
  });

  it('should handle onClick event', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<AddIcon onClick={handleClick} />);
    const iconElement = screen.getByRole('img');
    await user.click(iconElement);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should render the AddIcon component with a custom size', () => {
    const { container } = render(<AddIcon size={32} />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(svgElement).toHaveAttribute('width', '32');
    expect(svgElement).toHaveAttribute('height', '32');
  });
});
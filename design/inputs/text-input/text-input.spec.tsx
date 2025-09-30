import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { TextInput } from './text-input.js';
import styles from './text-input.module.scss';

describe('TextInput', () => {
  it('should render a text input with the provided placeholder', () => {
    const { container } = render(<TextInput value="" onChange={() => {}} placeholder="Enter text here" />);
    const input = container.querySelector('input');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('placeholder', 'Enter text here');
  });

  it('should update the value when the input changes', () => {
    const onChange = vi.fn();
    const { container } = render(<TextInput value="" onChange={onChange} />);
    const input = container.querySelector('input');
    fireEvent.change(input!, { target: { value: 'new value' } });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('should apply the correct CSS class', () => {
    const { container } = render(<TextInput value="" onChange={() => {}} />);
    const input = container.querySelector('input');
    expect(input).toHaveClass(styles.textInput);
  });
});
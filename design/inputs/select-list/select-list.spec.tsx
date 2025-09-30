import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { SelectList } from './select-list.js';
import styles from './select-list.module.scss';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

describe('SelectList', () => {
  it('should render the placeholder when no option is selected', () => {
    const { container } = render(<SelectList placeholder="Select an option" options={options} />);
    const placeholder = container.querySelector(`.${styles.placeholder}`);
    expect(placeholder).toHaveTextContent('Select an option');
  });

  it('should open the dropdown when the select display is clicked', () => {
    const { container } = render(<SelectList placeholder="Select an option" options={options} />);
    const selectDisplay = container.querySelector(`.${styles.selectDisplay}`);
    fireEvent.click(selectDisplay as Element);
    const dropdown = container.querySelector(`.${styles.dropdown}`);
    expect(dropdown).toBeInTheDocument();
  });

  it('should call onChange when an option is selected', () => {
    const onChange = vi.fn();
    const { container } = render(<SelectList options={options} onChange={onChange} />);
    const selectDisplay = container.querySelector(`.${styles.selectDisplay}`);
    fireEvent.click(selectDisplay as Element);
    const option = screen.getByText('Option 2');
    fireEvent.click(option);
    expect(onChange).toHaveBeenCalledWith('option2');
  });
});
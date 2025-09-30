import React, { useState } from 'react';
import { render, fireEvent } from '@testing-library/react';
import { Dropdown } from './dropdown.js';
import styles from './dropdown.module.scss';

// Wrapper component to manage state for testing controlled dropdown
const ControlledDropdown = ({ initialOpen = false, placeholderText = 'Toggle Dropdown' }) => {
  const [isOpen, setIsOpen] = useState(initialOpen);

  return (
    <Dropdown
      placeholder={<button>{placeholderText}</button>}
      open={isOpen}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div>Dropdown Content</div>
    </Dropdown>
  );
};

describe('Dropdown', () => {
  it('should render the placeholder', () => {
    const placeholderText = 'Open Dropdown';
    const { getByText } = render(
        <Dropdown placeholder={<button>{placeholderText}</button>} open={false}>
          <div>Dropdown Content</div>
        </Dropdown>
    );

    expect(getByText(placeholderText)).toBeInTheDocument();
  });

  it('should toggle the dropdown content visibility on click', () => {
    const { container, getByText } = render(<ControlledDropdown />);

    const placeholderButton = getByText('Toggle Dropdown');
    const contentElement = container.querySelector(`.${styles.content}`);

    // Initially closed
    expect(contentElement).not.toHaveClass(styles.open);

    // Click to open
    fireEvent.click(placeholderButton);

    // Now it should be open
    expect(contentElement).toHaveClass(styles.open);

    // Click again to close
    fireEvent.click(placeholderButton);

    // Now it should be closed
    expect(contentElement).not.toHaveClass(styles.open);
  });

  it('should position the dropdown content based on openPosition prop', () => {
    const { container } = render(
        <Dropdown placeholder={<button>Open Right</button>} open={true} openPosition="bottom-right">
          <div>Dropdown Content</div>
        </Dropdown>
    );
    const contentElement = container.querySelector(`.${styles.content}`);
    expect(contentElement).toHaveClass(styles.bottomRight);
    expect(contentElement).not.toHaveClass(styles.bottomLeft); // Ensure only one position class
  });

  it('should use bottom-left as default position', () => {
    const { container } = render(
      <Dropdown placeholder={<button>Open Left</button>} open={true}>
        <div>Dropdown Content</div>
      </Dropdown>
    );
    const contentElement = container.querySelector(`.${styles.content}`);
    expect(contentElement).toHaveClass(styles.bottomLeft);
    expect(contentElement).not.toHaveClass(styles.bottomRight);
  });
});
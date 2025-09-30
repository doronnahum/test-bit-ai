import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { CodeBlock } from './code-block.js';
import styles from './code-block.module.scss';

const mockCode = 'console.log("Hello, world!");';

describe('CodeBlock Component', () => {
  let writeTextSpy: vi.SpyInstance;

  beforeEach(() => {
    // Spy on the writeText method of the actual navigator.clipboard object
    // and mock its implementation.
    writeTextSpy = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
  });

  afterEach(() => {
    // Restore the original implementation after each test
    writeTextSpy.mockRestore();
  });

  it('should render the code block with the provided code', () => {
    const { container } = render(<CodeBlock code={mockCode} />);
    const codeElement = container.querySelector(`.${styles.code}`);
    expect(codeElement).toHaveTextContent(mockCode);
  });

  it('should copy the code to the clipboard when the copy button is clicked', async () => {
    const { container } = render(<CodeBlock code={mockCode} />);
    const copyButton = container.querySelector(`.${styles.copyButton}`);

    if (!copyButton) {
      throw new Error('Copy button not found');
    }

    fireEvent.click(copyButton);
    await waitFor(() => {
      expect(writeTextSpy).toHaveBeenCalledWith(mockCode);
    });
  });

  it('should display "Copied!" after successful copy', async () => {
    const { container } = render(<CodeBlock code={mockCode} />);
    const copyButton = container.querySelector(`.${styles.copyButton}`);

    if (!copyButton) {
      throw new Error('Copy button not found');
    }

    fireEvent.click(copyButton);
    await waitFor(() => {
      expect(copyButton).toHaveTextContent('Copied!');
    });
  });
});
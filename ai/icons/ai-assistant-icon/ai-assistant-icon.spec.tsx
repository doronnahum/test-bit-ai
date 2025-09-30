import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { AiAssistantIcon } from './ai-assistant-icon.js';
import styles from './ai-assistant-icon.module.scss';

describe('AiAssistantIcon', () => {
  test('renders the AI assistant icon with the correct class', () => {
    const { container } = render(
      <MockProvider>
        <AiAssistantIcon />
      </MockProvider>
    );
    const icon = container.querySelector(`.${styles.aiAssistantIcon}`);
    expect(icon).toBeInTheDocument();
  });

  test('renders the AI assistant icon with specified size', () => {
    const { container } = render(
      <MockProvider>
        <AiAssistantIcon size={32} />
      </MockProvider>
    );
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '32');
    expect(svg).toHaveAttribute('height', '32');
  });

  test('renders the AI assistant icon with a custom class', () => {
    const customClass = 'custom-icon-class';
    const { container } = render(
      <MockProvider>
        <AiAssistantIcon className={customClass} />
      </MockProvider>
    );
    const icon = container.querySelector(`.${customClass}`);
    expect(icon).toBeInTheDocument();
  });
});
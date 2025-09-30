import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { PromptEditor, AiProvider } from './prompt-editor.js';
import styles from './prompt-editor.module.scss';

describe('PromptEditor', () => {
  it('should call onSendPrompt with the correct prompt and provider when the send button is clicked', () => {
    const onSendPrompt = vi.fn();
    const { container } = render(
      <MockProvider>
        <PromptEditor onSendPrompt={onSendPrompt} />
      </MockProvider>
    );

    const input = container.querySelector<HTMLInputElement>(`.${  styles.textInput}`);
    const sendButton = container.querySelector<HTMLButtonElement>(`.${  styles.sendButton}`);

    if (input) {
      fireEvent.change(input, { target: { value: 'Test prompt' } });
    }

    if (sendButton) {
      fireEvent.click(sendButton);
    }

    expect(onSendPrompt).toHaveBeenCalledWith('Test prompt', 'gemini');
  });

  it('should update the AI provider when a provider button is clicked', () => {
    const onSendPrompt = vi.fn();
    const { container } = render(
      <MockProvider>
        <PromptEditor onSendPrompt={onSendPrompt} />
      </MockProvider>
    );

    const openaiButton = container.querySelector<HTMLButtonElement>(`.${  styles.providerButton  }:nth-child(2)`); // Select the second button (OpenAI)
    const input = container.querySelector<HTMLInputElement>(`.${  styles.textInput}`);
    const sendButton = container.querySelector<HTMLButtonElement>(`.${  styles.sendButton}`);

    if (openaiButton) {
      fireEvent.click(openaiButton);
    }

    if (input) {
      fireEvent.change(input, { target: { value: 'Test prompt' } });
    }

    if (sendButton) {
      fireEvent.click(sendButton);
    }
  
    expect(onSendPrompt).toHaveBeenCalledWith('Test prompt', 'openai');
  });

  it('should disable the send button when disabled prop is true', () => {
    const onSendPrompt = vi.fn();
    const { container } = render(
      <MockProvider>
        <PromptEditor onSendPrompt={onSendPrompt} disabled={true} />
      </MockProvider>
    );
  
    const sendButton = container.querySelector<HTMLButtonElement>(`.${  styles.sendButton}`);
    expect(sendButton?.disabled).toBe(true);
  });
});
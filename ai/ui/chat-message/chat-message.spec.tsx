import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { mockMessage } from '@doronnahum/ai.entities.message';
import { ChatMessage } from './chat-message.js';
import styles from './chat-message.module.scss';

describe('ChatMessage', () => {
  it('should render user message with correct styles', () => {
    const userMessage = mockMessage({ role: 'user', text: 'Hello from user' });
    const { container } = render(
      <MockProvider>
        <DoronnahumTheme>
          <ChatMessage message={userMessage} />
        </DoronnahumTheme>
      </MockProvider>
    );

    const chatMessageElement = container.querySelector(`.${styles.chatMessage}`);
    const userMessageElement = container.querySelector(`.${styles.user}`);
    expect(chatMessageElement).toBeInTheDocument();
    expect(userMessageElement).toBeInTheDocument();
  });

  it('should render assistant message with correct styles', () => {
    const assistantMessage = mockMessage({ role: 'assistant', text: 'Hello from assistant' });
    const { container } = render(
      <MockProvider>
        <DoronnahumTheme>
          <ChatMessage message={assistantMessage} />
        </DoronnahumTheme>
      </MockProvider>
    );

    const chatMessageElement = container.querySelector(`.${styles.chatMessage}`);
    const assistantMessageElement = container.querySelector(`.${styles.assistant}`);
    expect(chatMessageElement).toBeInTheDocument();
    expect(assistantMessageElement).toBeInTheDocument();
  });

  it('should display the message text', () => {
    const messageText = 'This is a test message';
    const message = mockMessage({ role: 'user', text: messageText });
    render(
      <MockProvider>
        <DoronnahumTheme>
          <ChatMessage message={message} />
        </DoronnahumTheme>
      </MockProvider>
    );
    expect(screen.getByText(messageText)).toBeInTheDocument();
  });
});
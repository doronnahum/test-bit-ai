import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { SpecificationChat } from './specification-chat.js';
import styles from './specification-chat.module.scss';

// Mock scrollIntoView for all elements in JSDOM
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn();
});

describe('SpecificationChat', () => {
  it('should render an empty chat initially', () => {
    const { container } = render(
      <MockProvider>
        <SpecificationChat onSendMessage={() => {}} />
      </MockProvider>
    );

    const messageContainer = container.querySelector(`.${styles.messagesContainer}`);
    // Expect 1 child for the messagesEndRef div, plus 1 for the initial loading bubble if isLoading is true
    expect(messageContainer?.children.length).toBe(1);

    const inputField = container.querySelector(`.${styles.inputField}`) as HTMLInputElement;
    expect(inputField).toBeInTheDocument();
  });

  it('should send a message when the send button is clicked', async () => {
    const onSendMessage = vi.fn();
    const { container } = render(
      <MockProvider>
        <SpecificationChat onSendMessage={onSendMessage} />
      </MockProvider>
    );

    const inputField = container.querySelector(`.${styles.inputField}`) as HTMLInputElement;
    fireEvent.change(inputField, { target: { value: 'שלום!' } });

    const sendButton = container.querySelector('button') as HTMLButtonElement; // Assuming Button renders a <button> element
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(onSendMessage).toHaveBeenCalledWith('שלום!');
    });
  });

  it('should display loading indicator when isLoading is true', () => {
    const { container } = render(
      <MockProvider>
        <SpecificationChat onSendMessage={() => {}} isLoading={true} />
      </MockProvider>
    );

    const loadingBubble = container.querySelector(`.${styles.loadingBubble}`);
    expect(loadingBubble).toBeInTheDocument();
  });
});
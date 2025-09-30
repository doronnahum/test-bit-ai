import React, { useState, useRef, useEffect } from 'react';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import { Message } from './message-type.js';
import styles from './specification-chat.module.scss';

export type SpecificationChatProps = {
  /**
   * An array of messages to display in the chat.
   */
  messages?: Message[];

  /**
   * Callback function when a user sends a message.
   */
  onSendMessage: (message: string) => void;

  /**
   * Placeholder text for the input field.
   */
  inputPlaceholder?: string;

  /**
   * Indicates if the chat is waiting for a response.
   */
  isLoading?: boolean;

  /**
   * Optional class name for the component.
   */
  className?: string;

  /**
   * Optional inline styles to apply to the root element.
   */
  style?: React.CSSProperties;
};

export function SpecificationChat({
  messages = [],
  onSendMessage,
  inputPlaceholder = 'שאלו את יועץ ה-AI...',
  isLoading = false,
  className,
  style,
}: SpecificationChatProps) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = () => {
    const trimmedMessage = inputValue.trim();
    if (trimmedMessage) {
      onSendMessage(trimmedMessage);
      setInputValue('');
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={classNames(styles.specificationChat, className)} style={style}>
      <div className={styles.messagesContainer}>
        {messages.map((msg, index) => (
          <div
            key={msg.id || index}
            className={classNames(styles.messageWrapper, styles[msg.sender])}
          >
            <div className={styles.messageBubble}>{msg.text}</div>
          </div>
        ))}
        {isLoading ? (
          <div className={classNames(styles.messageWrapper, styles.ai)}>
            <div className={classNames(styles.messageBubble, styles.loadingBubble)}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
          </div>
        ) : null}
        <div ref={messagesEndRef} />
      </div>
      <div className={styles.inputContainer}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={inputPlaceholder}
          className={styles.inputField}
          disabled={isLoading}
          aria-label="Chat input"
        />
        <Button
          onClick={handleSendMessage}
          disabled={!inputValue.trim() || isLoading}
          appearance="primary"
        >
          שלח
        </Button>
      </div>
    </div>
  );
}
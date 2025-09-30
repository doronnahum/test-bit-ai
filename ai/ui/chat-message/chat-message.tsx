import React from 'react';
import classNames from 'classnames';
import { Avatar } from '@doronnahum/design.content.avatar';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import type { Message } from '@doronnahum/ai.entities.message';
import styles from './chat-message.module.scss';

export type ChatMessageProps = {
  /**
   * The message object to display, containing text and role.
   */
  message: Message;
  /**
   * Optional custom class name for the root element.
   */
  className?: string;
  /**
   * Optional inline styles for the root element.
   */
  style?: React.CSSProperties;
};

/**
 * A component that renders a single chat message.
 * It displays an avatar and a message bubble, styled differently based on whether the sender is a user or an assistant.
 * The component has a modern look with subtle animations and depth.
 */
export function ChatMessage({ message, className, style }: ChatMessageProps) {
  const { text, role } = message;

  const isUser = role === 'user';
  const avatarName = isUser ? 'You' : 'AI Assistant';

  const rootClasses = classNames(
    styles.chatMessage,
    {
      [styles.user]: isUser,
      [styles.assistant]: !isUser,
    },
    className
  );

  return (
    <div className={rootClasses} style={style}>
      <Avatar name={avatarName} size="small" />
      <div className={styles.messageBubble}>
        <Paragraph>{text}</Paragraph>
      </div>
    </div>
  );
}
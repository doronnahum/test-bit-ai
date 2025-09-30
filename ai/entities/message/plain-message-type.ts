import type { MessageRole } from './message-role-type.js';

/**
 * A plain object representation of a message.
 * This is used for serialization and deserialization.
 */
export type PlainMessage = {
  /**
   * unique identifier for the message.
   */
  id: string;

  /**
   * the textual content of the message.
   */
  text: string;

  /**
   * the role of the message's sender.
   */
  role: MessageRole;

  /**
   * the timestamp when the message was created. Can be a Date object or an ISO string.
   */
  createdAt?: string | Date;

  /**
   * the timestamp when the message was last updated. Can be a Date object or an ISO string.
   */
  updatedAt?: string | Date;

  /**
   * optional identifier for the user who sent the message.
   */
  userId?: string;
};
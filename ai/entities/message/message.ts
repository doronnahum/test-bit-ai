import { v4 as uuid } from 'uuid';
import type { PlainMessage } from './plain-message-type.js';
import type { MessageRole } from './message-role-type.js';

/**
 * Represents a single message in a chatbot conversation.
 * This class encapsulates the properties and behavior of a message.
 */
export class Message {
  constructor(
    /**
     * unique identifier for the message.
     */
    readonly id: string,

    /**
     * the textual content of the message.
     */
    readonly text: string,

    /**
     * the role of the sender, e.g., 'user' or 'assistant'.
     */
    readonly role: MessageRole,

    /**
     * the date and time when the message was created.
     */
    readonly createdAt: Date,

    /**
     * the date and time when the message was last updated.
     */
    readonly updatedAt: Date,

    /**
     * optional identifier for the user who sent the message.
     */ readonly userId?: string
  ) {}

  /**
   * serializes the Message instance into a plain JavaScript object.
   * Dates are converted to ISO 8601 strings.
   * @returns A plain object representation of the message.
   */
  toObject(): Omit<PlainMessage, 'createdAt' | 'updatedAt'> & {
    createdAt: string;
    updatedAt: string;
  } {
    return {
      id: this.id,
      text: this.text,
      role: this.role,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
      userId: this.userId,
    };
  }

  /**
   * creates a new Message instance from a plain object.
   * If an id is not provided, a new UUID will be generated.
   * If timestamps are not provided, they will be set to the current time.
   * @param plainMessage - The plain object to create the message from. Requires `text` and `role`.
   * @returns A new Message instance.
   */
  static from(
    plainMessage: Partial<PlainMessage> & Pick<PlainMessage, 'text' | 'role'>
  ): Message {
    const {
      id = uuid(),
      text,
      role,
      createdAt,
      updatedAt,
      userId,
    } = plainMessage;

    const creationDate = createdAt ? new Date(createdAt) : new Date();
    const updateDate = updatedAt ? new Date(updatedAt) : creationDate;

    return new Message(id, text, role, creationDate, updateDate, userId);
  }
}
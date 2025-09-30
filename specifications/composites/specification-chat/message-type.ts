export type Message = {
  /**
   * The text content of the message.
   */
  text: string;
  /**
   * The sender of the message, 'user' or 'ai'.
   */
  sender: 'user' | 'ai';
  /**
   * Optional unique identifier for the message.
   */
  id?: string;
};
import { v4 as uuid } from 'uuid';
import { Message } from './message.js';
import type { PlainMessage } from './plain-message-type.js';

/**
 * Creates a mock message for development and testing.
 * @param override - Partial message data to override the default mock values.
 * @returns A mock Message instance.
 */
export function mockMessage(override: Partial<PlainMessage> = {}): Message {
  const defaults: PlainMessage = {
    id: uuid(),
    text: 'Hello, this is a mock user message.',
    role: 'user',
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 'user-mock-123',
  };

  const props = { ...defaults, ...override };

  return Message.from(props);
}

/**
 * Creates an array of mock messages to simulate a conversation.
 * @returns An array of mock Message instances.
 */
export function mockMessages(): Message[] {
  return [
    mockMessage({
      id: 'msg-mock-1',
      role: 'user',
      text: 'What is the estimated cost for a standard finish?',
      createdAt: new Date('2023-11-21T10:00:00Z'),
      updatedAt: new Date('2023-11-21T10:00:00Z'),
    }),
    mockMessage({
      id: 'msg-mock-2',
      role: 'assistant',
      text: 'For a standard finish, the estimated cost is between 8,000 to 11,000 NIS per square meter.',
      createdAt: new Date('2023-11-21T10:00:05Z'),
      updatedAt: new Date('2023-11-21T10:00:05Z'),
    }),
    mockMessage({
      id: 'msg-mock-3',
      role: 'user',
      text: 'Okay, thanks!',
      createdAt: new Date('2023-11-21T10:01:00Z'),
      updatedAt: new Date('2023-11-21T10:01:00Z'),
      userId: 'user-mock-456',
    }),
  ];
}
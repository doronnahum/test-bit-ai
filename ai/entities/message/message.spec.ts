import { Message } from './message.js';
import { mockMessage } from './message.mock.js';

describe('Message', () => {
  it('should create a Message instance from a plain object', () => {
    const plainMessage = {
      text: 'Hello',
      role: 'user',
    };
    const message = Message.from(plainMessage);
    expect(message).toBeInstanceOf(Message);
    expect(message.text).toBe(plainMessage.text);
    expect(message.role).toBe(plainMessage.role);
  });

  it('should serialize a Message instance to a plain object with ISO date strings', () => {
    const message = mockMessage();
    const messageObject = message.toObject();
    expect(typeof messageObject.createdAt).toBe('string');
    expect(typeof messageObject.updatedAt).toBe('string');
  });

  it('should create a Message instance with a new UUID if no ID is provided', () => {
    const plainMessage = {
      text: 'Hello',
      role: 'user',
    };
    const message = Message.from(plainMessage);
    expect(message.id).toBeDefined();
  });
});
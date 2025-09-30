import { User } from './user.js';
import { mockUser } from './user.mock.js';

describe('User', () => {
  it('should create a User instance from a plain object', () => {
    const plainUser = {
      userId: '123',
      email: 'test@example.com',
      username: 'testuser',
      imageUrl: 'http://example.com/image.jpg',
      roles: ['admin', 'member'],
    };
    const user = User.from(plainUser);
    expect(user).toBeInstanceOf(User);
    expect(user.userId).toBe(plainUser.userId);
    expect(user.email).toBe(plainUser.email);
  });

  it('should serialize a User instance to a plain object', () => {
    const user = mockUser();
    const plainUser = user.toObject();
    expect(plainUser.userId).toBe(user.userId);
    expect(plainUser.username).toBe(user.username);
    expect(plainUser.email).toBe(user.email);
    expect(plainUser.imageUrl).toBe(user.imageUrl);
    expect(plainUser.roles).toBe(user.roles);
  });

  it('should get the id of the user', () => {
    const user = mockUser();
    expect(user.id).toBe(user.userId);
  });
});
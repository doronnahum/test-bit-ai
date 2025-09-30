import { v4 as uuidv4 } from 'uuid';
import { User } from './user.js';
import type { PlainUser } from './user.js';

/**
 * Mocks a user entity.
 * @param override A partial plain user object to override the mock.
 * @returns A mocked user instance.
 */
export function mockUser(override?: Partial<PlainUser>): User {
  const defaultUser: PlainUser = {
    userId: uuidv4(),
    username: 'barbt',
    email: 'barbara.t@acme.com',
    imageUrl: 'https://static.bit.dev/harmony/support/support-avatar.svg',
    roles: ['member'],
  };

  return User.from({ ...defaultUser, ...override });
}

/**
 * Mocks an array of users.
 * @returns An array of mocked user instances.
 */
export function mockUsers(): User[] {
  return [
    mockUser(),
    mockUser({
      username: 'john-doe',
      email: 'john.doe@acme.com',
      imageUrl: undefined,
      roles: ['admin', 'member'],
    }),
    mockUser({
      username: 'jane-doe',
      email: 'jane.doe@acme.com',
      imageUrl: undefined,
      roles: ['member'],
    }),
  ];
}
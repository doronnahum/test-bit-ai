import { renderHook, act } from '@testing-library/react';
import { mockUser, User } from '@doronnahum/builder-platform.entities.user';
import { vi } from 'vitest';
import { gql } from '@apollo/client';
import { MockedProvider } from '@apollo/client/testing'; // Using Apollo's MockedProvider for mutation testing

import { useAuth } from './use-auth.js';

const mockLoginMutation = (user: User) => ({
  request: {
    query: gql`
      mutation LoginUser($input: LoginUserInput!) {
        loginUser(input: $input) {
          userId
          email
          username
          imageUrl
          roles
        }
      }
    `,
    variables: { input: { email: 'test@example.com', password: 'password123' } },
  },
  result: {
    data: {
      loginUser: user.toObject(),
    },
  },
});

const mockSignupMutation = (user: User) => ({
  request: {
    query: gql`
      mutation CreateUser($input: CreateUserInput!) {
        createUser(input: $input) {
          userId
          email
          username
          imageUrl
          roles
        }
      }
    `,
    variables: { input: { email: 'test@example.com', password: 'password123', name: 'Test User' } },
  },
  result: {
    data: {
      createUser: user.toObject(),
    },
  },
});

const mockLogoutMutation = () => ({
  request: {
    query: gql`
      mutation LogoutUser {
        logoutUser
      }
    `,
    variables: {}, // Logout mutation typically does not take variables
  },
  result: {
    data: {
      logoutUser: true,
    },
  },
});

const mockUpdatePasswordMutation = (user: User) => ({
  request: {
    query: gql`
      mutation UpdateUser($input: UpdateUserInput!) {
        updateUser(input: $input) {
          userId
          email
          username
          imageUrl
          roles
        }
      }
    `,
    variables: { input: { password: 'newPassword123' } },
  },
  result: {
    data: {
      updateUser: user.toObject(),
    },
  },
});

describe('useAuth', () => {
  it('should initialize with a mock user', () => {
    const initialUser = mockUser({ userId: 'test-id', username: 'testuser', email: 'test@example.com' });
    const { result } = renderHook(() => useAuth(initialUser), {
      wrapper: ({ children }) => (
        // Using MockedProvider from Apollo to ensure proper context for useAuth, even if no mocks are strictly needed here.
        <MockedProvider addTypename={false}>
          {children}
        </MockedProvider>
      ),
    });

    expect(result.current.user).toEqual(initialUser);
  });

  it('should log in a user and update the state', async () => {
    const userToLogin = mockUser({ userId: 'login-id', username: 'loginuser', email: 'login@example.com' });
    const loginOptions = { email: 'test@example.com', password: 'password123' };

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => (
        <MockedProvider mocks={[mockLoginMutation(userToLogin)]} addTypename={false}>
          {children}
        </MockedProvider>
      ),
    });

    let loggedInUser: User | undefined;

    await act(async () => {
      loggedInUser = await result.current.login(loginOptions);
    });

    expect(result.current.user?.userId).toBe('login-id');
    expect(result.current.user?.username).toBe('loginuser');
    expect(loggedInUser?.username).toBe('loginuser');
  });

  it('should log out a user and clear the state', async () => {
    const initialUser = mockUser({ userId: 'test-id', username: 'testuser', email: 'test@example.com' });

    const { result } = renderHook(() => useAuth(initialUser), {
      wrapper: ({ children }) => (
        <MockedProvider mocks={[mockLogoutMutation()]} addTypename={false}>
          {children}
        </MockedProvider>
      ),
    });

    // Ensure the user is initially set before logout
    expect(result.current.user).toEqual(initialUser);

    await act(async () => {
      await result.current.logout();
    });

    expect(result.current.user).toBeNull();
  });
});
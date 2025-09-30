import { useState, useEffect, useCallback } from 'react';
import { gql, useMutation, useApolloClient } from '@apollo/client';
import { User } from '@doronnahum/builder-platform.entities.user';
import { useCurrentUser } from './use-current-user.js';
import type { CreateUserOptions } from './create-user-options-type.js';
import type { LoginUserOptions } from './login-user-options-type.js';
import type { UpdatePasswordOptions } from './update-password-options-type.js';

const LOGIN_MUTATION = gql`
  mutation LoginUser($input: LoginUserInput!) {
    loginUser(input: $input) {
      userId
      email
      username
      imageUrl
      roles
    }
  }
`;

const SIGNUP_MUTATION = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      userId
      email
      username
      imageUrl
      roles
    }
  }
`;

const LOGOUT_MUTATION = gql`
  mutation LogoutUser {
    logoutUser
  }
`;

const UPDATE_PASSWORD_MUTATION = gql`
  mutation UpdateUser($input: UpdateUserInput!) {
    updateUser(input: $input) {
      userId
      email
      username
      imageUrl
      roles
    }
  }
`;

/**
 * The returned value from the useAuth hook.
 */
export type AuthState = {
  /**
   * The currently authenticated user object, or null if not authenticated.
   */
  user: User | null;
  /**
   * A function to log in a user. Throws on error.
   */
  login: (options: LoginUserOptions) => Promise<User>;
  /**
   * A function to sign up a new user. Throws on error.
   */
  signup: (options: CreateUserOptions) => Promise<User>;
  /**
   * A function to log out the current user. Throws on error.
   */
  logout: () => Promise<void>;
  /**
   * A function to update the current user's password. Throws on error.
   */
  updatePassword: (options: UpdatePasswordOptions) => Promise<User>;
  /**
   * True if the initial user authentication check is in progress.
   */
  loading: boolean;
  /**
   * An error object if the initial user check failed.
   */
  error?: Error;
};

/**
 * A comprehensive hook for managing user authentication state.
 * It fetches the current user on mount and provides methods for login, logout, signup, and password updates.
 * @param mockUser An optional user object to initialize the hook for testing or storybook environments.
 * @returns An object containing the authentication state and action methods.
 */
export function useAuth(mockUser?: User): AuthState {
  const [user, setUser] = useState<User | null>(mockUser ?? null);
  const apolloClient = useApolloClient();

  const { user: fetchedUser, loading: initialLoading, error: initialError } = useCurrentUser({
    skip: !!mockUser || !!user,
  });

  useEffect(() => {
    if (fetchedUser) {
      setUser(fetchedUser);
    }
  }, [fetchedUser]);

  const [loginMutation] = useMutation(LOGIN_MUTATION);
  const [signupMutation] = useMutation(SIGNUP_MUTATION);
  const [logoutMutation] = useMutation(LOGOUT_MUTATION);
  const [updatePasswordMutation] = useMutation(UPDATE_PASSWORD_MUTATION);

  const login = useCallback(async (options: LoginUserOptions): Promise<User> => {
    const { data } = await loginMutation({ variables: { input: options } });
    if (!data?.loginUser) {
      throw new Error('Login failed: Invalid server response');
    }
    const loggedInUser = User.from(data.loginUser);
    setUser(loggedInUser);
    return loggedInUser;
  }, [loginMutation]);

  const signup = useCallback(async (options: CreateUserOptions): Promise<User> => {
    const { data } = await signupMutation({ variables: { input: options } });
     if (!data?.createUser) {
      throw new Error('Signup failed: Invalid server response');
    }
    const signedUpUser = User.from(data.createUser);
    setUser(signedUpUser);
    return signedUpUser;
  }, [signupMutation]);
  
  const logout = useCallback(async (): Promise<void> => {
    await logoutMutation();
    setUser(null);
    await apolloClient.resetStore();
  }, [logoutMutation, apolloClient]);

  const updatePassword = useCallback(async (options: UpdatePasswordOptions): Promise<User> => {
    const { data } = await updatePasswordMutation({ variables: { input: { password: options.password } } });
    if (!data?.updateUser) {
      throw new Error('Password update failed: Invalid server response');
    }
    const updatedUser = User.from(data.updateUser);
    setUser(updatedUser);
    return updatedUser;
  }, [updatePasswordMutation]);

  return {
    user,
    login,
    signup,
    logout,
    updatePassword,
    loading: initialLoading && !user,
    error: initialError,
  };
}
import { useQuery, gql } from '@apollo/client';
import { User } from '@doronnahum/builder-platform.entities.user';

const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    getCurrentUser {
      userId
      email
      username
      imageUrl
      roles
    }
  }
`;

/**
 * Options for the useCurrentUser hook.
 */
export type UseCurrentUserOptions = {
  /**
   * If provided, the hook will not fetch data and will return this user instead.
   * Useful for testing.
   */
  mockData?: User;
  /**
   * If true, the query will not be executed.
   */
  skip?: boolean;
};

/**
 * The return value of the useCurrentUser hook.
 */
export type UseCurrentUserValue = {
  /**
   * The currently authenticated user, or undefined if not available.
   */
  user?: User;
  /**
   * A boolean that is true if the query is in flight.
   */
  loading: boolean;
  /**
   * An error object if the query failed.
   */
  error?: Error;
};

/**
 * Hook to fetch the currently authenticated user's data.
 * @param options Optional configuration for the hook.
 * @returns An object with the user data, loading state, and error state.
 */
export function useCurrentUser(options?: UseCurrentUserOptions): UseCurrentUserValue {
  const { data, loading, error } = useQuery(GET_CURRENT_USER, {
    skip: !!options?.mockData || options?.skip,
  });

  if (options?.mockData) {
    return { user: options.mockData, loading: false, error: undefined };
  }

  const user = data?.getCurrentUser ? User.from(data.getCurrentUser) : undefined;

  return { user, loading, error };
}
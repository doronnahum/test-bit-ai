import { gql, useQuery, ApolloError, ApolloQueryResult } from '@apollo/client';
import { AiSettings } from '@doronnahum/ai.entities.ai-settings';

/**
 * GraphQL query to fetch AI settings.
 */
const GET_AI_SETTINGS = gql`
  query GetAiSettings {
    getAiSettings {
      apiKey
      model
      temperature
    }
  }
`;

/**
 * Options for the useGetAiSettings hook.
 */
export type UseGetAiSettingsOptions = {
  /**
   * Mock data to be used instead of fetching from the server.
   * This is useful for testing and development.
   */
  mockData?: AiSettings;
};

/**
 * The return value of the useGetAiSettings hook.
 */
export type UseGetAiSettingsResult = {
  /**
   * The fetched AI settings.
   */
  settings?: AiSettings;
  /**
   * A boolean that is true if the query is in flight and false otherwise.
   */
  loading: boolean;
  /**
   * Any error that occurred during the query.
   */
  error?: ApolloError;
  /**
   * A function to refetch the AI settings.
   */
  refetch: () => Promise<ApolloQueryResult<any>>;
};

/**
 * A React hook to fetch AI settings.
 * @param options - Options for the hook, including mock data.
 * @returns An object containing the AI settings, loading state, error, and refetch function.
 */
export function useGetAiSettings(options?: UseGetAiSettingsOptions): UseGetAiSettingsResult {
  const { data, loading, error, refetch } = useQuery(GET_AI_SETTINGS, {
    skip: !!options?.mockData,
  });

  if (options?.mockData) {
    return {
      settings: options.mockData,
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve({} as ApolloQueryResult<any>),
    };
  }

  const settings = data?.getAiSettings ? AiSettings.from(data.getAiSettings) : undefined;

  return { settings, loading, error, refetch };
}
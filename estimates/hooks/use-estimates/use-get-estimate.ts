import { useQuery, gql, ApolloError, ApolloQueryResult } from '@apollo/client';
import { Estimate, PlainEstimate } from '@doronnahum/estimates.entities.estimate';

const GET_ESTIMATE = gql`
  query GetEstimate($options: GetEstimateOptionsInput!) {
    getEstimate(options: $options) {
      id
      name
      description
      items {
        specificationItemId
        finishLevel
        quantity
        cost
      }
      totalCost
      createdAt
      updatedAt
    }
  }
`;

/**
 * Options for fetching a single estimate.
 */
export type UseGetEstimateOptions = {
  /**
   * Mock data to be used instead of fetching from the server.
   */
  mockData?: PlainEstimate;
};

type GetEstimateQueryData = {
  getEstimate: PlainEstimate;
};

/**
 * Result of the useGetEstimate hook.
 */
export type UseGetEstimateResult = {
  /**
   * The fetched estimate.
   */
  estimate?: Estimate;
  /**
   * The loading state of the query.
   */
  loading: boolean;
  /**
   * The error state of the query.
   */
  error?: ApolloError;
  /**
   * A function to refetch the estimate.
   */
  refetch: (variables?: Partial<{ options: { id: string; } }>) => Promise<ApolloQueryResult<GetEstimateQueryData>>;
};

/**
 * A React hook for fetching a single estimate by its ID.
 * @param id The ID of the estimate to fetch.
 * @param options Hook options, including mock data.
 * @returns The estimate data, loading state, error, and refetch function.
 */
export function useGetEstimate(id?: string, options?: UseGetEstimateOptions): UseGetEstimateResult {
  const { mockData } = options || {};

  const { data, loading, error, refetch } = useQuery<GetEstimateQueryData>(GET_ESTIMATE, {
    variables: { options: { id } },
    skip: !!mockData || !id,
  });

  if (mockData) {
    const result = { data: { getEstimate: mockData }, loading: false, networkStatus: 7 } as ApolloQueryResult<GetEstimateQueryData>;
    return {
      estimate: Estimate.from(mockData),
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve(result),
    };
  }

  const estimate = data?.getEstimate ? Estimate.from(data.getEstimate) : undefined;

  return { estimate, loading, error, refetch };
}
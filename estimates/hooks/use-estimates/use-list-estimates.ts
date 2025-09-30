import { useQuery, gql, ApolloError, ApolloQueryResult } from '@apollo/client';
import { Estimate, PlainEstimate } from '@doronnahum/estimates.entities.estimate';
import type { ListEstimatesOptions } from './list-estimates-options-type.js';

const LIST_ESTIMATES = gql`
  query ListEstimates($options: ListEstimatesOptionsInput) {
    listEstimates(options: $options) {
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
 * Options for the useListEstimates hook.
 */
export type UseListEstimatesOptions = {
  /**
   * Mock data to be used instead of fetching from the server.
   */
  mockData?: PlainEstimate[];
};

type ListEstimatesQueryData = {
  listEstimates: PlainEstimate[];
};

/**
 * Result of the useListEstimates hook.
 */
export type UseListEstimatesResult = {
  /**
   * The fetched list of estimates.
   */
  estimates?: Estimate[];
  /**
   * The loading state of the query.
   */
  loading: boolean;
  /**
   * The error state of the query.
   */
  error?: ApolloError;
  /**
   * A function to refetch the estimates.
   */
  refetch: (variables?: Partial<{ options: ListEstimatesOptions }>) => Promise<ApolloQueryResult<ListEstimatesQueryData>>;
};


/**
 * A React hook for fetching a list of estimates.
 * @param listOptions Options for pagination and filtering.
 * @param options Hook options, including mock data.
 * @returns The list of estimates, loading state, error, and refetch function.
 */
export function useListEstimates(
  listOptions?: ListEstimatesOptions,
  options?: UseListEstimatesOptions
): UseListEstimatesResult {
  const { mockData } = options || {};

  const { data, loading, error, refetch } = useQuery<ListEstimatesQueryData>(LIST_ESTIMATES, {
    variables: { options: listOptions },
    skip: !!mockData,
  });

  if (mockData) {
    const result = { data: { listEstimates: mockData }, loading: false, networkStatus: 7 } as ApolloQueryResult<ListEstimatesQueryData>;
    return {
      estimates: mockData.map(Estimate.from),
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve(result),
    };
  }

  const estimates = data?.listEstimates
    ? data.listEstimates.map(Estimate.from)
    : undefined;

  return { estimates, loading, error, refetch };
}
import { useQuery, gql, ApolloError } from '@apollo/client';
import { SpecificationItem } from './specification-item-type.js';

const GET_SPECIFICATION_ITEM = gql`
  query GetSpecificationItem($id: ID!) {
    getSpecificationItem(id: $id) {
      id
      name
      description
      quantity
      costRanges {
        finishLevel
        minCost
        maxCost
      }
      createdAt
      updatedAt
    }
  }
`;

/**
 * Options for the useGetSpecificationItem hook.
 */
export type UseGetSpecificationItemOptions = {
  /**
   * The ID of the specification item to fetch.
   */
  id: string;
  /**
   * Optional mock data to use instead of fetching.
   */
  mockData?: SpecificationItem;
};

/**
* The result of the useGetSpecificationItem hook.
*/
export type UseGetSpecificationItemResult = {
  /**
   * The fetched specification item.
   */
  specificationItem?: SpecificationItem;
  /**
   * Whether the query is in progress.
   */
  loading: boolean;
  /**
   * Any error that occurred during the query.
   */
  error?: ApolloError;
  /**
   * A function to refetch the data.
   */
  refetch: (variables?: Partial<{ id: string }>) => Promise<any>;
};

/**
 * Hook to fetch a single specification item by its ID.
 * @param options - Options for fetching, including the ID and optional mock data.
 * @returns An object with the specification item, loading state, error, and refetch function.
 */
export function useGetSpecificationItem({ id, mockData }: UseGetSpecificationItemOptions): UseGetSpecificationItemResult {
  const { data, loading, error, refetch } = useQuery(GET_SPECIFICATION_ITEM, {
    variables: { id },
    skip: !id || !!mockData,
  });

  if (mockData) {
    return {
      specificationItem: mockData,
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve(),
    };
  }

  return {
    specificationItem: data?.getSpecificationItem,
    loading,
    error,
    refetch,
  };
}
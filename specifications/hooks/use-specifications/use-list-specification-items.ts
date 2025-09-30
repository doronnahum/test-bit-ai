import { useQuery, gql, ApolloError } from '@apollo/client';
import { SpecificationItem } from './specification-item-type.js';

const LIST_SPECIFICATION_ITEMS = gql`
  query ListSpecificationItems($offset: Int, $limit: Int, $search: String) {
    listSpecificationItems(offset: $offset, limit: $limit, search: $search) {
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
 * Options for the useListSpecificationItems hook.
 */
export type UseListSpecificationItemsOptions = {
  /**
   * Number of items to skip for pagination.
   */
  offset?: number;
  /**
   * Maximum number of items to return.
   */
  limit?: number;
  /**
   * Search term to filter items by.
   */
  search?: string;
  /**
   * Optional mock data to use instead of fetching.
   */
  mockData?: SpecificationItem[];
};

/**
* The result of the useListSpecificationItems hook.
*/
export type UseListSpecificationItemsResult = {
  /**
   * The list of specification items.
   */
  specificationItems?: SpecificationItem[];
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
  refetch: (variables?: Partial<UseListSpecificationItemsOptions>) => Promise<any>;
};

/**
 * Hook to fetch a list of specification items.
 * @param options - Options for listing, including pagination, search, and mock data.
 * @returns An object with the list of specification items, loading state, error, and refetch function.
 */
export function useListSpecificationItems(options?: UseListSpecificationItemsOptions): UseListSpecificationItemsResult {
  const { data, loading, error, refetch } = useQuery(LIST_SPECIFICATION_ITEMS, {
    variables: {
      offset: options?.offset,
      limit: options?.limit,
      search: options?.search,
    },
    skip: !!options?.mockData,
  });

  if (options?.mockData) {
    return {
      specificationItems: options.mockData,
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve(),
    };
  }

  return {
    specificationItems: data?.listSpecificationItems,
    loading,
    error,
    refetch,
  };
}
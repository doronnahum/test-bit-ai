import { useMutation, gql, ApolloError } from '@apollo/client';
import { SpecificationItem } from './specification-item-type.js';
import { CostRangeInput } from './cost-range-type.js';

const CREATE_SPECIFICATION_ITEM = gql`
  mutation CreateSpecificationItem($input: CreateSpecificationItemInput!) {
    createSpecificationItem(input: $input) {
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
 * The input for creating a specification item.
 */
export type CreateSpecificationItemInput = {
  /**
   * The name of the new item.
   */
  name: string;
  /**
   * The description of the new item.
   */
  description: string;
  /**
   * The quantity of the new item.
   */
  quantity: number;
  /**
   * Optional cost ranges for the new item.
   */
  costRanges?: CostRangeInput[];
};

/**
 * The function to execute the creation mutation.
 * @param input - The data for the new specification item.
 * @returns A promise that resolves with the mutation result.
 */
export type CreateSpecificationItemFn = (
  input: CreateSpecificationItemInput
) => Promise<{ data?: { createSpecificationItem: SpecificationItem } }>;


/**
 * The result of the useCreateSpecificationItem hook.
 */
export type UseCreateSpecificationItemResult = [
  /**
   * The function to call to create a new item.
   */
  CreateSpecificationItemFn,
  /**
   * The result object from the mutation.
   */
  {
    data?: { createSpecificationItem: SpecificationItem };
    loading: boolean;
    error?: ApolloError;
  }
];

/**
 * Hook to create a new specification item.
 * @returns A tuple with the create function and the mutation result.
 */
export function useCreateSpecificationItem(): UseCreateSpecificationItemResult {
  const [createItem, { data, loading, error }] = useMutation(CREATE_SPECIFICATION_ITEM);

  const createSpecificationItem: CreateSpecificationItemFn = async (input) => {
    return createItem({
      variables: { input },
    });
  };

  return [createSpecificationItem, { data, loading, error }];
}
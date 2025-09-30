import { useMutation, gql, ApolloError } from '@apollo/client';
import { SpecificationItem } from './specification-item-type.js';
import { CostRangeInput } from './cost-range-type.js';

const UPDATE_SPECIFICATION_ITEM = gql`
  mutation UpdateSpecificationItem($input: UpdateSpecificationItemInput!) {
    updateSpecificationItem(input: $input) {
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
 * The input for updating a specification item. ID is required.
 */
export type UpdateSpecificationItemInput = {
  /**
   * The ID of the item to update.
   */
  id: string;
  /**
   * The new name for the item.
   */
  name?: string;
  /**
   * The new description for the item.
   */
  description?: string;
  /**
   * The new quantity for the item.
   */
  quantity?: number;
  /**
   * The new set of cost ranges for the item.
   */
  costRanges?: CostRangeInput[];
};

/**
 * The function to execute the update mutation.
 * @param input - The data to update the specification item with.
 * @returns A promise that resolves with the mutation result.
 */
export type UpdateSpecificationItemFn = (
  input: UpdateSpecificationItemInput
) => Promise<{ data?: { updateSpecificationItem: SpecificationItem } }>;

/**
 * The result of the useUpdateSpecificationItem hook.
 */
export type UseUpdateSpecificationItemResult = [
  /**
   * The function to call to update an item.
   */
  UpdateSpecificationItemFn,
  /**
   * The result object from the mutation.
   */
  {
    data?: { updateSpecificationItem: SpecificationItem };
    loading: boolean;
    error?: ApolloError;
  }
];

/**
 * Hook to update an existing specification item.
 * @returns A tuple with the update function and the mutation result.
 */
export function useUpdateSpecificationItem(): UseUpdateSpecificationItemResult {
  const [updateItem, { data, loading, error }] = useMutation(UPDATE_SPECIFICATION_ITEM);

  const updateSpecificationItem: UpdateSpecificationItemFn = async (input) => {
    return updateItem({
      variables: { input },
    });
  };

  return [updateSpecificationItem, { data, loading, error }];
}
import { useMutation, gql, ApolloError } from '@apollo/client';

const DELETE_SPECIFICATION_ITEM = gql`
  mutation DeleteSpecificationItem($id: ID!) {
    deleteSpecificationItem(id: $id)
  }
`;

/**
 * The function to execute the deletion mutation.
 * @param id - The ID of the specification item to delete.
 * @returns A promise that resolves with the mutation result.
 */
export type DeleteSpecificationItemFn = (
  id: string
) => Promise<{ data?: { deleteSpecificationItem: boolean } }>;

/**
 * The result of the useDeleteSpecificationItem hook.
 */
export type UseDeleteSpecificationItemResult = [
  /**
   * The function to call to delete an item.
   */
  DeleteSpecificationItemFn,
  /**
   * The result object from the mutation.
   */
  {
    data?: { deleteSpecificationItem: boolean };
    loading: boolean;
    error?: ApolloError;
  }
];

/**
 * Hook to delete a specification item by its ID.
 * @returns A tuple with the delete function and the mutation result.
 */
export function useDeleteSpecificationItem(): UseDeleteSpecificationItemResult {
  const [deleteItem, { data, loading, error }] = useMutation(DELETE_SPECIFICATION_ITEM);

  const deleteSpecificationItem: DeleteSpecificationItemFn = async (id: string) => {
    return deleteItem({
      variables: { id },
    });
  };

  return [deleteSpecificationItem, { data, loading, error }];
}
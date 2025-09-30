import { useMutation, gql, ApolloError, FetchResult } from '@apollo/client';

const DELETE_ESTIMATE = gql`
  mutation DeleteEstimate($options: DeleteEstimateOptionsInput!) {
    deleteEstimate(options: $options)
  }
`;

type DeleteEstimateMutationData = {
  deleteEstimate: boolean;
};

/**
 * The state of the delete estimate mutation.
 */
export type DeleteEstimateState = {
  /**
   * The result of the deletion, which is a boolean.
   */
  data?: boolean;
  /**
   * The loading state of the mutation.
   */
  loading: boolean;
  /**
   * The error state of the mutation.
   */
  error?: ApolloError;
};

/**
 * Type for the delete estimate function returned by the hook.
 */
type DeleteEstimateFn = (id: string) => Promise<FetchResult<DeleteEstimateMutationData>>;

/**
 * A React hook for deleting an estimate.
 * @returns A tuple containing the delete function and the mutation state.
 */
export function useDeleteEstimate(): [DeleteEstimateFn, DeleteEstimateState] {
  const [deleteEstimateMutation, { data, loading, error }] = useMutation<DeleteEstimateMutationData>(DELETE_ESTIMATE);

  const deleteEstimate: DeleteEstimateFn = async (id: string) => {
    return deleteEstimateMutation({
      variables: { options: { id } },
    });
  };

  return [deleteEstimate, { data: data?.deleteEstimate, loading, error }];
}
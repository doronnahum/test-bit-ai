import { useMutation, gql, ApolloError, FetchResult } from '@apollo/client';
import { Estimate, PlainEstimate } from '@doronnahum/estimates.entities.estimate';
import type { SaveEstimateOptions } from './save-estimate-options-type.js';

const SAVE_ESTIMATE = gql`
  mutation SaveEstimate($options: SaveEstimateOptionsInput!) {
    saveEstimate(options: $options) {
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

type SaveEstimateMutationData = {
  saveEstimate: PlainEstimate;
};

/**
 * The state of the save estimate mutation.
 */
export type SaveEstimateState = {
  /**
   * The saved estimate data.
   */
  data?: Estimate;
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
 * Type for the save estimate function returned by the hook.
 */
type SaveEstimateFn = (options: SaveEstimateOptions) => Promise<FetchResult<{ saveEstimate: Estimate | undefined }>>;

/**
 * A React hook for creating or updating an estimate.
 * @returns A tuple containing the save function and the mutation state.
 */
export function useSaveEstimate(): [SaveEstimateFn, SaveEstimateState] {
  const [saveEstimateMutation, { data, loading, error }] = useMutation<SaveEstimateMutationData>(SAVE_ESTIMATE);

  const saveEstimate: SaveEstimateFn = async (options: SaveEstimateOptions) => {
    const result = await saveEstimateMutation({
      variables: { options },
    });

    const deserializedData = result.data?.saveEstimate ? Estimate.from(result.data.saveEstimate) : undefined;
    
    return {
      ...result,
      data: deserializedData ? { saveEstimate: deserializedData } : undefined
    };
  };

  const deserializedStateData = data?.saveEstimate
    ? Estimate.from(data.saveEstimate)
    : undefined;

  return [saveEstimate, { data: deserializedStateData, loading, error }];
}
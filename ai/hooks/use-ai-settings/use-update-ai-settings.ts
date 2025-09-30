import { gql, useMutation, ApolloError } from '@apollo/client';
import { AiSettings, PlainAiSettings } from '@doronnahum/ai.entities.ai-settings';

/**
 * GraphQL mutation to update AI settings.
 */
const UPDATE_AI_SETTINGS = gql`
  mutation UpdateAiSettings($options: AiSettingsOptionsInput) {
    updateAiSettings(options: $options) {
      apiKey
      model
      temperature
    }
  }
`;

/**
 * The options for updating AI settings. Corresponds to AiSettingsOptionsInput.
 */
export type UpdateAiSettingsOptions = Partial<PlainAiSettings>;

/**
 * Type for the function that executes the mutation.
 * @param options - The settings to update.
 */
export type UpdateAiSettingsFn = (
  options: UpdateAiSettingsOptions
) => Promise<AiSettings | undefined>;

/**
 * The return value of the useUpdateAiSettings hook.
 */
export type UseUpdateAiSettingsResult = [
  /**
   * Function to execute the update mutation.
   */
  UpdateAiSettingsFn,
  {
    /**
     * The updated AI settings data from the last mutation.
     */
    data?: AiSettings;
    /**
     * A boolean that is true if the mutation is in flight and false otherwise.
     */
    loading: boolean;
    /**
     * Any error that occurred during the mutation.
     */
    error?: ApolloError;
  }
];

/**
 * A React hook to update AI settings.
 * @returns A tuple containing the update function and the mutation result.
 */
export function useUpdateAiSettings(): UseUpdateAiSettingsResult {
  const [updateMutation, { data, loading, error }] = useMutation(UPDATE_AI_SETTINGS);

  const updateAiSettings: UpdateAiSettingsFn = async (options) => {
    try {
      const result = await updateMutation({
        variables: { options },
        refetchQueries: ['GetAiSettings'],
      });

      if (result.data?.updateAiSettings) {
        return AiSettings.from(result.data.updateAiSettings);
      }
    } catch (e) {
      // The useMutation hook already captures the error in its result.
      // We can re-throw it if the consumer wants to handle it with try/catch.
      console.error('Update AI settings failed:', e);
      throw e;
    }
    return undefined;
  };

  const settings = data?.updateAiSettings ? AiSettings.from(data.updateAiSettings) : undefined;

  return [updateAiSettings, { data: settings, loading, error }];
}
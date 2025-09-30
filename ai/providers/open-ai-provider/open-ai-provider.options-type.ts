/**
 * Defines the options for initializing the OpenAiProvider.
 */
export type OpenAiProviderOptions = {
  /**
   * The API key for accessing the OpenAI service.
   * If not provided, the provider will attempt to use the OPENAI_API_KEY environment variable.
   */
  apiKey?: string;
};
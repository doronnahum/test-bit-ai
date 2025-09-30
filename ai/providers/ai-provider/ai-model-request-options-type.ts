/**
 * Defines the options for an AI model request.
 */
export type AiModelRequestOptions = {
  /**
   * The specific AI model to use for the request.
   */
  model?: string;

  /**
   * Controls the randomness of the output. Higher values mean more random output.
   */
  temperature?: number;

  /**
   * A system-level prompt to guide the AI's behavior and responses.
   */
  systemPrompt?: string;

  /**
   * The maximum number of tokens to generate in the response.
   */
  maxTokens?: number;
};
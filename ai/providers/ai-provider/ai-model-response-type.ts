/**
 * Represents the response received from an AI model.
 */
export type AiModelResponse = {
  /**
   * The text content of the AI's response.
   */
  text: string;

  /**
   * Optional metadata associated with the response, such as usage statistics or other provider-specific information.
   */
  metadata?: Record<string, unknown>;
};
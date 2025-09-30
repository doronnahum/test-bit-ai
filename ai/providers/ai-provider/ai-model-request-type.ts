import type { AiModelRequestOptions } from './ai-model-request-options-type.js';

/**
 * Represents a request sent to an AI model.
 */
export type AiModelRequest = {
  /**
   * The main prompt or question to the AI model.
   */
  prompt: string;

  /**
   * Additional options to configure the AI model's behavior.
   */
  options: AiModelRequestOptions;

  /**
   * An optional callback function to handle streaming responses.
   * If provided, the AI response will be delivered in chunks.
   * @param chunk A piece of the response text.
   */
  stream?: (chunk: string) => void;
};
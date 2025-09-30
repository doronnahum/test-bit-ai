import type { AiModelRequest } from './ai-model-request-type.js';
import type { AiModelResponse } from './ai-model-response-type.js';

/**
 * Abstract class representing an AI provider.
 * Implementations of this class provide a concrete way to interact with a specific AI service.
 * This serves as the interface for defining AI providers for the AI aspect.
 */
export abstract class AiProvider {
  /**
   * The unique name of the AI provider (e.g., "openai", "gemini").
   */
  public abstract readonly name: string;

  /**
   * Sends a request to the AI model and returns the response.
   * @param request The AI model request object containing the prompt and options.
   * @returns A promise that resolves to the AI model's response.
   */
  public abstract request(request: AiModelRequest): Promise<AiModelResponse>;
}
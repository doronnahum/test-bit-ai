/**
 * A plain object representing AI settings.
 */
export type PlainAiSettings = {
  /**
   * The API key for the AI service.
   */
  apiKey: string;

  /**
   * The preferred AI model to use for generating responses.
   */
  model?: string;

  /**
   * The temperature setting for the AI model, controlling the creativity of the response.
   */
  temperature: number;
};

/**
 * A data entity for AI settings.
 * This class encapsulates properties like the preferred AI model, API keys, and other personalization options.
 */
export class AiSettings {
  constructor(
    /**
     * The API key for the AI service.
     */
    readonly apiKey: string,

    /**
     * The preferred AI model to use for generating responses.
     */
    readonly model: string | undefined,

    /**
     * The temperature setting for the AI model, controlling the creativity of the response.
     */
    readonly temperature: number
  ) {}

  /**
   * Serializes the AI settings into a plain, serializable object.
   */
  toObject(): PlainAiSettings {
    return {
      apiKey: this.apiKey,
      model: this.model,
      temperature: this.temperature,
    };
  }

  /**
   * Creates an AiSettings instance from a plain object.
   * @param plainAiSettings The plain object to create the instance from.
   */
  static from(plainAiSettings: PlainAiSettings): AiSettings {
    return new AiSettings(
      plainAiSettings.apiKey,
      plainAiSettings.model,
      plainAiSettings.temperature
    );
  }
}
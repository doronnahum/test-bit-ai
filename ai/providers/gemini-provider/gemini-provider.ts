import {
  AiProvider,
  AiModelRequest,
  AiModelResponse,
} from '@doronnahum/ai.providers.ai-provider';
import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
  GenerationConfig,
} from '@google/generative-ai';
import type { GeminiProviderOptions } from './gemini-provider.options-type.js';

/**
 * An AI Provider that integrates with Google's Gemini models.
 * It uses the @google/generative-ai SDK to send requests to the Gemini API.
 * This serves as an integration for using Gemini models based on the AI provider interface.
 */
export class GeminiProvider extends AiProvider {
  /**
   * The unique name of the provider.
   */
  public readonly name = 'gemini';

  /**
   * Instance of the GoogleGenerativeAI client.
   */
  private genAI: GoogleGenerativeAI;

  /**
   * Default safety settings to apply to all requests.
   * This helps in blocking harmful content based on predefined categories.
   */
  private readonly safetySettings = [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
  ];

  /**
   * Initializes a new instance of the GeminiProvider.
   * @param options Configuration options for the Gemini provider, including the API key.
   */
  constructor(options: GeminiProviderOptions) {
    super();
    if (!options.apiKey) {
      throw new Error('Google Gemini API key is required for GeminiProvider.');
    }
    this.genAI = new GoogleGenerativeAI(options.apiKey);
  }

  /**
   * Sends a request to the Gemini model and returns the response.
   * @param request The AI model request object containing the prompt and options.
   * @returns A promise that resolves to the AI model's response, including text and metadata.
   */
  public async request(request: AiModelRequest): Promise<AiModelResponse> {
    const { prompt, options, stream } = request;
    const modelName = options.model || 'gemini-pro';

    const generationConfig: GenerationConfig = {
      ...(options.maxTokens && { maxOutputTokens: options.maxTokens }),
      ...(options.temperature && { temperature: options.temperature }),
    };

    const generativeModel = this.genAI.getGenerativeModel({
      model: modelName,
      safetySettings: this.safetySettings,
      generationConfig,
      // The systemInstruction parameter can directly accept a string.
      ...(options.systemPrompt && { systemInstruction: options.systemPrompt }),
    });

    if (stream) {
      const streamingResult =
        await generativeModel.generateContentStream(prompt);
      let fullText = '';
      for await (const chunk of streamingResult.stream) {
        const chunkText = chunk.text();
        if (chunkText) {
          fullText += chunkText;
          stream(chunkText);
        }
      }
      const finalResponse = await streamingResult.response;
      return {
        text: fullText,
        metadata: { usage: finalResponse.usageMetadata },
      };
    }

    const result = await generativeModel.generateContent(prompt);
    const {response} = result;
    const text = response.text();

    return {
      text,
      metadata: { usage: response.usageMetadata },
    };
  }
}
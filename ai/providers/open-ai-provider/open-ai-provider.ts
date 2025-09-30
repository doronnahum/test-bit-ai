import {
  AiProvider,
  AiModelRequest,
  AiModelResponse,
} from '@doronnahum/ai.providers.ai-provider';
import OpenAI from 'openai';
import type { ChatCompletion } from 'openai/resources/chat/completions.js';
import type { OpenAiProviderOptions } from './open-ai-provider.options-type.js';

/**
 * An AI Provider implementation for interacting with OpenAI models.
 * This class provides a concrete way to interact with the OpenAI service,
 * handling both standard and streaming requests.
 */
export class OpenAiProvider extends AiProvider {
  /**
   * The unique name of the AI provider.
   */
  public readonly name = 'openai';

  /**
   * Instance of the OpenAI client.
   */
  private openai: OpenAI;

  /**
   * Initializes a new instance of the OpenAiProvider.
   * @param options Configuration options for the OpenAI provider, including the API key.
   * If no API key is provided, it will fall back to the OPENAI_API_KEY environment variable.
   */
  constructor(options: OpenAiProviderOptions = {}) {
    super();
    this.openai = new OpenAI({
      apiKey: options.apiKey || process.env.OPENAI_API_KEY,
    });
  }

  /**
   * Sends a request to the OpenAI model and returns the response.
   * @param request The AI model request object containing the prompt and options.
   * @returns A promise that resolves to the AI model's response.
   */
  public async request(request: AiModelRequest): Promise<AiModelResponse> {
    const { prompt, options, stream } = request;
    const {
      model = 'gpt-4',
      temperature,
      maxTokens,
      systemPrompt,
    } = options;

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [];
    if (systemPrompt) {
      messages.push({ role: 'system', content: systemPrompt });
    }
    messages.push({ role: 'user', content: prompt });

    if (stream) {
      return this.handleStreamRequest(
        messages,
        model,
        temperature,
        maxTokens,
        stream
      );
    }

    return this.handleStandardRequest(messages, model, temperature, maxTokens);
  }

  /**
   * Handles a standard, non-streaming request to the OpenAI API.
   * @param messages The array of messages to send to the model.
   * @param model The specific AI model to use.
   * @param temperature Controls the randomness of the output.
   * @param maxTokens The maximum number of tokens to generate.
   * @returns A promise that resolves to the AI model's response.
   */
  private async handleStandardRequest(
    messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[],
    model: string,
    temperature: number | undefined,
    maxTokens: number | undefined
  ): Promise<AiModelResponse> {
    const completion: ChatCompletion =
      await this.openai.chat.completions.create({
        model,
        messages,
        temperature,
        max_tokens: maxTokens,
        stream: false,
      });

    const text = completion.choices[0]?.message?.content ?? '';

    return {
      text,
      metadata: {
        usage: completion.usage,
        model: completion.model,
        id: completion.id,
      },
    };
  }

  /**
   * Handles a streaming request to the OpenAI API, sending chunks of the response
   * to the provided callback function.
   * @param messages The array of messages to send to the model.
   * @param model The specific AI model to use.
   * @param temperature Controls the randomness of the output.
   * @param maxTokens The maximum number of tokens to generate.
   * @param streamCallback The callback function to handle streaming response chunks.
   * @returns A promise that resolves to the final, complete AI model's response.
   */
  private async handleStreamRequest(
    messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[],
    model: string,
    temperature: number | undefined,
    maxTokens: number | undefined,
    streamCallback: (chunk: string) => void
  ): Promise<AiModelResponse> {
    const stream = await this.openai.chat.completions.create({
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    });

    let fullText = '';
    let responseModel = '';
    let responseId = '';

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        fullText += content;
        streamCallback(content);
      }
      if (chunk.model) responseModel = chunk.model;
      if (chunk.id) responseId = chunk.id;
    }

    return {
      text: fullText,
      metadata: {
        model: responseModel,
        id: responseId,
      },
    };
  }
}
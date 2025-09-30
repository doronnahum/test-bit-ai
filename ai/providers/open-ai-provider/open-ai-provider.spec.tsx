import { describe, it, expect, vi } from 'vitest';
import { AiModelRequest } from '@doronnahum/ai.providers.ai-provider';
import { OpenAiProvider } from './open-ai-provider.js';

describe('OpenAiProvider', () => {
  it('should initialize with an API key from options', () => {
    const apiKey = 'test-api-key';
    const provider = new OpenAiProvider({ apiKey });
    expect((provider as any).openai.apiKey).toBe(apiKey);
  });

  it('should initialize with an API key from environment variables', () => {
    const apiKey = 'test-api-key-from-env';
    vi.stubEnv('OPENAI_API_KEY', apiKey);
    const provider = new OpenAiProvider();
    expect((provider as any).openai.apiKey).toBe(apiKey);
    vi.unstubAllEnvs();
  });

  it('should make a request and return a response', async () => {
    const apiKey = 'test-api-key';
    const provider = new OpenAiProvider({ apiKey });
    const mockCompletion = {
      choices: [{ message: { content: 'This is a test response.' } }],
      usage: { prompt_tokens: 10, completion_tokens: 20, total_tokens: 30 },
      model: 'gpt-4',
      id: 'cmpl-123',
    };

    (provider as any).openai.chat.completions.create = vi
      .fn()
      .mockResolvedValue(mockCompletion);

    const request: AiModelRequest = {
      prompt: 'This is a test prompt.',
      options: { model: 'gpt-4' },
    };

    const response = await provider.request(request);

    expect(response.text).toBe('This is a test response.');
    expect(response.metadata).toEqual({
      usage: { prompt_tokens: 10, completion_tokens: 20, total_tokens: 30 },
      model: 'gpt-4',
      id: 'cmpl-123',
    });
  });
});
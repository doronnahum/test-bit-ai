import { describe, it, expect, vi } from 'vitest';
import { AiModelRequest } from '@doronnahum/ai.providers.ai-provider';
import { GeminiProvider } from './gemini-provider.js';

describe('GeminiProvider', () => {
  const apiKey = 'test-api-key';

  it('should create a GeminiProvider instance', () => {
    const provider = new GeminiProvider({ apiKey });
    expect(provider).toBeInstanceOf(GeminiProvider);
    expect(provider.name).toBe('gemini');
  });

  it('should throw an error if apiKey is not provided', () => {
    expect(() => {
      // @ts-expect-error
      new GeminiProvider({});
    }).toThrowError('Google Gemini API key is required for GeminiProvider.');
  });

  it('should make a request to the Gemini model and return a response', async () => {
    const provider = new GeminiProvider({ apiKey });
    const mockResponse = {
      text: 'This is a test response from Gemini.',
      metadata: { usage: {promptTokenCount: 10,
        candidatesTokenCount: 20,
        totalTokenCount: 30} },
    };

    const mockGenerateContent = vi.fn().mockResolvedValue({ response: { text: () => mockResponse.text, usageMetadata: mockResponse.metadata.usage } });
    // @ts-expect-error
    provider.genAI.getGenerativeModel = vi.fn().mockReturnValue({ generateContent: mockGenerateContent });

    const request: AiModelRequest = {
      prompt: 'Test prompt',
      options: {},
    };

    const response = await provider.request(request);
    expect(response.text).toBe(mockResponse.text);
    expect(response.metadata).toEqual({ usage: {promptTokenCount: 10,
      candidatesTokenCount: 20,
      totalTokenCount: 30} });
  });
});
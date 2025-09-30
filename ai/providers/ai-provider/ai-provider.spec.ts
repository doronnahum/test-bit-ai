import { describe, it, expect, vi } from 'vitest';
import { AiProvider } from './ai-provider.js';
import type { AiModelRequest } from './ai-model-request-type.js';
import type { AiModelResponse } from './ai-model-response-type.js';

describe('AiProvider', () => {
  it('should define an abstract class', () => {
    expect(typeof AiProvider).toBe('function');
  });

  it('should require a name property', () => {
    class MockAiProvider extends AiProvider {
      name = 'mock';

      request = vi.fn() as (request: AiModelRequest) => Promise<AiModelResponse>;
    }

    const provider = new MockAiProvider();
    expect(provider.name).toBe('mock');
  });

  it('should require a request method', async () => {
    class MockAiProvider extends AiProvider {
      name = 'mock';

      request = vi.fn().mockResolvedValue({ text: 'test' }) as (request: AiModelRequest) => Promise<AiModelResponse>;
    }

    const provider = new MockAiProvider();
    const request: AiModelRequest = { prompt: 'test', options: {} };
    const response = await provider.request(request);
    expect(response.text).toBe('test');
    expect(provider.request).toHaveBeenCalledWith(request);
  });
});
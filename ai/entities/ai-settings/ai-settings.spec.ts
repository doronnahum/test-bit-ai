import { AiSettings } from './ai-settings.js';

describe('AiSettings', () => {
  it('should create an AiSettings instance from a plain object', () => {
    const plainSettings = {
      apiKey: 'test-api-key',
      model: 'test-model',
      temperature: 0.7,
    };
    const aiSettings = AiSettings.from(plainSettings);
    expect(aiSettings.apiKey).toBe(plainSettings.apiKey);
    expect(aiSettings.model).toBe(plainSettings.model);
    expect(aiSettings.temperature).toBe(plainSettings.temperature);
  });

  it('should serialize an AiSettings instance to a plain object', () => {
    const aiSettings = new AiSettings('test-api-key', 'test-model', 0.7);
    const plainSettings = aiSettings.toObject();
    expect(plainSettings.apiKey).toBe('test-api-key');
    expect(plainSettings.model).toBe('test-model');
    expect(plainSettings.temperature).toBe(0.7);
  });

  it('should handle undefined model', () => {
    const plainSettings = {
      apiKey: 'test-api-key',
      temperature: 0.7,
    };
    const aiSettings = AiSettings.from(plainSettings as any);
    expect(aiSettings.apiKey).toBe(plainSettings.apiKey);
    expect(aiSettings.temperature).toBe(plainSettings.temperature);
  });
});
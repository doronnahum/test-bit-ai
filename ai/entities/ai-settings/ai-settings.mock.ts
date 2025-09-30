import { AiSettings, PlainAiSettings } from './ai-settings.js';

/**
 * Creates a mock AiSettings object.
 * Supports overriding default mock properties.
 * @param override - A partial plain AI settings object to override the default mock values.
 * @returns A mock AiSettings instance.
 */
export function mockAiSettings(override?: Partial<PlainAiSettings>): AiSettings {
  const defaultSettings: PlainAiSettings = {
    apiKey: 'mock-api-key-abc-123',
    model: 'gpt-4',
    temperature: 0.5,
  };

  return AiSettings.from({ ...defaultSettings, ...override });
}
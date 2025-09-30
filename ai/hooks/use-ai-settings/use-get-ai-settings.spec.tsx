import { renderHook, act } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockAiSettings } from '@doronnahum/ai.entities.ai-settings';
import { gql } from '@apollo/client';
import { useGetAiSettings } from './use-get-ai-settings.js';

const GET_AI_SETTINGS = gql`
  query GetAiSettings {
    getAiSettings {
      apiKey
      model
      temperature
    }
  }
`;

describe('useGetAiSettings', () => {
  it('should return AI settings from mock data', () => {
    const mockData = mockAiSettings({ apiKey: 'test-key', model: 'test-model', temperature: 0.5 });
    const { result } = renderHook(() => useGetAiSettings({ mockData }), {
      wrapper: MockProvider,
    });

    expect(result.current.settings).toEqual(mockData);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
  });

  it('should return loading as true initially', () => {
    const { result } = renderHook(() => useGetAiSettings(), {
      wrapper: MockProvider,
    });

    expect(result.current.loading).toBe(true);
  });

  it('should return refetch function', () => {
    const { result } = renderHook(() => useGetAiSettings(), {
      wrapper: MockProvider,
    });

    expect(result.current.refetch).toBeDefined();
  });
});
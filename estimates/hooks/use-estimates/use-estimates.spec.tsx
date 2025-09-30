import { renderHook, act } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Estimate, mockEstimates } from '@doronnahum/estimates.entities.estimate';
import { ApolloClient, InMemoryCache, gql, useQuery } from '@apollo/client';
import { useGetEstimate } from './use-get-estimate.js';
import { useListEstimates } from './use-list-estimates.js';
import { useSaveEstimate } from './use-save-estimate.js';
import { useDeleteEstimate } from './use-delete-estimate.js';

const mockEstimate = mockEstimates()[0];

vi.mock('@apollo/client', async () => {
  const actualApolloClient = await vi.importActual<typeof import('@apollo/client')>('@apollo/client');
  return {
    ...actualApolloClient,
    useQuery: vi.fn().mockReturnValue({
      data: {
        getEstimate: mockEstimate.toObject(),
      },
      loading: false,
      error: undefined,
      refetch: vi.fn(),
      // Adding missing properties for InteropQueryResult type
      called: true,
      client: {} as any, // Dummy client
      observable: {} as any, // Dummy observable
      networkStatus: 7, // NetworkStatus.ready
      fetchMore: vi.fn(),
      updateQuery: vi.fn(),
      startPolling: vi.fn(),
      stopPolling: vi.fn(),
      subscribeToMore: vi.fn(),
      variables: {},
    }),
    useMutation: vi.fn().mockReturnValue([
      vi.fn().mockResolvedValue({
        data: {
          saveEstimate: mockEstimate.toObject(),
          deleteEstimate: true,
        },
      }),
      {
        loading: false,
        error: undefined,
      },
    ]),
    gql: actualApolloClient.gql,
    ApolloClient: actualApolloClient.ApolloClient,
    InMemoryCache: actualApolloClient.InMemoryCache,
  };
});

describe('useGetEstimate', () => {
  it('should return an estimate', () => {
    const { result } = renderHook(() => useGetEstimate(mockEstimate.id), {
      wrapper: ({ children }) => (
        <MockProvider>
          {children}
        </MockProvider>
      ),
    });

    expect(result.current.estimate?.id).toBe(mockEstimate.id);
  });
});

describe('useListEstimates', () => {
  it('should return a list of estimates', () => {
    // Reconfigure the globally mocked useQuery specifically for this test
    vi.mocked(useQuery).mockReturnValue({
      data: {
        listEstimates: [mockEstimate.toObject()],
      },
      loading: false,
      error: undefined,
      refetch: vi.fn(),
      // Adding missing properties for InteropQueryResult type
      called: true,
      client: {} as any,
      observable: {} as any,
      networkStatus: 7, // NetworkStatus.ready
      fetchMore: vi.fn(),
      updateQuery: vi.fn(),
      startPolling: vi.fn(),
      stopPolling: vi.fn(),
      subscribeToMore: vi.fn(),
      variables: {},
    });
    const { result } = renderHook(() => useListEstimates(), {
      wrapper: ({ children }) => (
        <MockProvider>
          {children}
        </MockProvider>
      ),
    });

    expect(result.current.estimates?.[0].id).toBe(mockEstimate.id);
  });
});

describe('useSaveEstimate', () => {
  it('should save an estimate', async () => {
    const { result } = renderHook(() => useSaveEstimate(), {
      wrapper: ({ children }) => (
        <MockProvider>
          {children}
        </MockProvider>
      ),
    });

    const [saveEstimate] = result.current; // Get the function directly

    const options = {
      id: mockEstimate.id,
      name: mockEstimate.name,
      description: mockEstimate.description,
      items: [],
    };

    let savedEstimate;
    await act(async () => { // Await the act to ensure state updates are processed
      savedEstimate = await saveEstimate(options);
    });

    // After act, result.current reflects the updated state
    const [, stateAfterMutation] = result.current;
    expect(stateAfterMutation.data?.id).toBe(mockEstimate.id);
  });
});

describe('useDeleteEstimate', () => {
  it('should delete an estimate', async () => {
    const { result } = renderHook(() => useDeleteEstimate(), {
      wrapper: ({ children }) => (
        <MockProvider>
          {children}
        </MockProvider>
      ),
    });

    const [deleteEstimate] = result.current; // Get the function directly

    await act(async () => { // Await the act to ensure state updates are processed
      await deleteEstimate(mockEstimate.id);
    });

    // After act, result.current reflects the updated state
    const [, stateAfterMutation] = result.current;
    expect(stateAfterMutation.data).toBe(true);
  });
});
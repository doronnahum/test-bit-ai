import { renderHook, act } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { gql } from '@apollo/client';

import { useCreateSpecificationItem } from './use-create-specification-item.js';
import { useDeleteSpecificationItem } from './use-delete-specification-item.js';
import { useGetSpecificationItem } from './use-get-specification-item.js';
import { useListSpecificationItems } from './use-list-specification-items.js';
import { useUpdateSpecificationItem } from './use-update-specification-item.js';

// GraphQL operations (copied from hook files for mocking)
const CREATE_SPECIFICATION_ITEM = gql`
  mutation CreateSpecificationItem($input: CreateSpecificationItemInput!) {
    createSpecificationItem(input: $input) {
      id
      name
      description
      quantity
      costRanges {
        finishLevel
        minCost
        maxCost
      }
      createdAt
      updatedAt
    }
  }
`;

const DELETE_SPECIFICATION_ITEM = gql`
  mutation DeleteSpecificationItem($id: ID!) {
    deleteSpecificationItem(id: $id)
  }
`;

const GET_SPECIFICATION_ITEM = gql`
  query GetSpecificationItem($id: ID!) {
    getSpecificationItem(id: $id) {
      id
      name
      description
      quantity
      costRanges {
        finishLevel
        minCost
        maxCost
      }
      createdAt
      updatedAt
    }
  }
`;

const LIST_SPECIFICATION_ITEMS = gql`
  query ListSpecificationItems($offset: Int, $limit: Int, $search: String) {
    listSpecificationItems(offset: $offset, limit: $limit, search: $search) {
      id
      name
      description
      quantity
      costRanges {
        finishLevel
        minCost
        maxCost
      }
      createdAt
      updatedAt
    }
  }
`;

const UPDATE_SPECIFICATION_ITEM = gql`
  mutation UpdateSpecificationItem($input: UpdateSpecificationItemInput!) {
    updateSpecificationItem(input: $input) {
      id
      name
      description
      quantity
      costRanges {
        finishLevel
        minCost
        maxCost
      }
      createdAt
      updatedAt
    }
  }
`;

// Sample data for SpecificationItem
const mockSpecificationItem1 = {
  id: '123',
  name: 'Mock Item 1',
  description: 'This is a mock specification item 1.',
  quantity: 5,
  costRanges: [
    { finishLevel: 'Basic', minCost: 10, maxCost: 20 },
    { finishLevel: 'Premium', minCost: 30, maxCost: 40 },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const mockSpecificationItem2 = {
  id: '124',
  name: 'Mock Item 2',
  description: 'This is a mock specification item 2.',
  quantity: 10,
  costRanges: [
    { finishLevel: 'Basic', minCost: 50, maxCost: 60 },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const mockSpecificationItemsList = [mockSpecificationItem1, mockSpecificationItem2];

const mocks = [
  {
    request: {
      query: CREATE_SPECIFICATION_ITEM,
      variables: {
        input: {
          name: 'test',
          description: 'test',
          quantity: 1,
        },
      },
    },
    result: {
      data: {
        createSpecificationItem: {
          ...mockSpecificationItem1,
          id: 'new-created-id',
          name: 'test',
          description: 'test',
          quantity: 1,
        },
      },
    },
  },
  {
    request: {
      query: DELETE_SPECIFICATION_ITEM,
      variables: { id: '123' },
    },
    result: {
      data: { deleteSpecificationItem: true },
    },
  },
  {
    request: {
      query: GET_SPECIFICATION_ITEM,
      variables: { id: '123' },
    },
    result: {
      data: { getSpecificationItem: mockSpecificationItem1 },
    },
  },
  {
    request: {
      query: LIST_SPECIFICATION_ITEMS,
      variables: { offset: undefined, limit: undefined, search: undefined },
    },
    result: {
      data: { listSpecificationItems: mockSpecificationItemsList },
    },
  },
  {
    request: {
      query: UPDATE_SPECIFICATION_ITEM,
      variables: {
        input: {
          id: '123',
          name: 'test',
          description: 'test',
          quantity: 1,
        },
      },
    },
    result: {
      data: {
        updateSpecificationItem: {
          ...mockSpecificationItem1,
          name: 'test',
          description: 'test',
          quantity: 1,
          updatedAt: new Date().toISOString(),
        },
      },
    },
  },
];

describe('useCreateSpecificationItem', () => {
  it('should call createSpecificationItem', async () => {
    const { result } = renderHook(() => useCreateSpecificationItem(), {
      wrapper: ({ children }) => <MockProvider mocks={mocks}>{children}</MockProvider>,
    });

    const createSpecificationItem = result.current[0];
    const input = {
      name: 'test',
      description: 'test',
      quantity: 1,
    };

    await act(async () => {
      await createSpecificationItem(input);
    });

    expect(result.current[1].loading).toBe(false);
    expect(result.current[1].data?.createSpecificationItem).toBeDefined();
    expect(result.current[1].data?.createSpecificationItem.id).toEqual('new-created-id');
    expect(result.current[1].data?.createSpecificationItem.name).toEqual(input.name);
    expect(result.current[1].data?.createSpecificationItem.description).toEqual(input.description);
    expect(result.current[1].data?.createSpecificationItem.quantity).toEqual(input.quantity);
  });
});

describe('useDeleteSpecificationItem', () => {
  it('should call deleteSpecificationItem', async () => {
    const { result } = renderHook(() => useDeleteSpecificationItem(), {
      wrapper: ({ children }) => <MockProvider mocks={mocks}>{children}</MockProvider>,
    });

    const deleteSpecificationItem = result.current[0];

    await act(async () => {
      await deleteSpecificationItem('123');
    });

    expect(result.current[1].loading).toBe(false);
    expect(result.current[1].data?.deleteSpecificationItem).toBe(true);
  });
});

describe('useGetSpecificationItem', () => {
  it('should call getSpecificationItem', async () => {
    const { result, waitForNextUpdate } = renderHook(() => useGetSpecificationItem({ id: '123' }), {
      wrapper: ({ children }) => <MockProvider mocks={mocks}>{children}</MockProvider>,
    });

    expect(result.current.loading).toBe(true);
    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
    expect(result.current.specificationItem).toEqual(mockSpecificationItem1);
  });
});

describe('useListSpecificationItems', () => {
  it('should call listSpecificationItems', async () => {
    const { result, waitForNextUpdate } = renderHook(() => useListSpecificationItems(), {
      wrapper: ({ children }) => <MockProvider mocks={mocks}>{children}</MockProvider>,
    });

    expect(result.current.loading).toBe(true);
    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
    expect(result.current.specificationItems).toEqual(mockSpecificationItemsList);
  });
});

describe('useUpdateSpecificationItem', () => {
  it('should call updateSpecificationItem', async () => {
    const { result } = renderHook(() => useUpdateSpecificationItem(), {
      wrapper: ({ children }) => <MockProvider mocks={mocks}>{children}</MockProvider>,
    });

    const updateSpecificationItem = result.current[0];
    const input = {
      id: '123',
      name: 'test',
      description: 'test',
      quantity: 1,
    };

    await act(async () => {
      await updateSpecificationItem(input);
    });

    expect(result.current[1].loading).toBe(false);
    expect(result.current[1].data?.updateSpecificationItem).toBeDefined();
    expect(result.current[1].data?.updateSpecificationItem.id).toEqual(input.id);
    expect(result.current[1].data?.updateSpecificationItem.name).toEqual(input.name);
    expect(result.current[1].data?.updateSpecificationItem.description).toEqual(input.description);
    expect(result.current[1].data?.updateSpecificationItem.quantity).toEqual(input.quantity);
  });
});
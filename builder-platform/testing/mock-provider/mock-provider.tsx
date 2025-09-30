import React, { type ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MockedProvider } from '@apollo/client/testing/index.js';
import { EmptyContainer } from './empty-container.js';
import { MockContext } from './mock-provider-context.js';

export type MockProviderProps = {
  /**
   * The child components to be rendered within the mock environment.
   */
  children?: ReactNode;

  /**
   * If true, the MemoryRouter will not be used, and routing capabilities will be disabled.
   * Defaults to false.
   */
  noRouter?: boolean;
};

/**
 * A mock provider for testing and developing components in isolation.
 * It wraps children with essential providers like MemoryRouter for routing and
 * MockedProvider for Apollo Client, simulating a real application environment.
 * It also sets a mock context, allowing components to adapt their behavior for testing purposes.
 * @param {MockProviderProps} props The component props.
 * @returns {React.ReactElement} The mock provider wrapping the children.
 */
export function MockProvider({ children, noRouter }: MockProviderProps): React.ReactElement {
  const Router = noRouter ? EmptyContainer : MemoryRouter;

  return (
    <MockContext.Provider value={true}>
      <Router>
        <MockedProvider addTypename={false}>
          {children}
        </MockedProvider>
      </Router>
    </MockContext.Provider>
  );
}
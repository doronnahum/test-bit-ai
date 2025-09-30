import { createContext } from 'react';

/**
 * Context to determine if the component is running in a mock environment.
 * Consumers can use this context to provide mock data or behavior.
 */
export const MockContext = createContext<boolean>(false);
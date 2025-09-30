import { useContext } from 'react';
import { MockContext } from './mock-provider-context.js';

/**
 * A hook to determine if a component is running within a mock environment
 * provided by MockProvider.
 * This is useful for conditionally providing mock data or behavior in components and hooks.
 * @returns {boolean} Returns true if the component is inside a MockProvider, otherwise false.
 */
export function useIsMock(): boolean {
  const isMock = useContext(MockContext);
  return isMock;
}
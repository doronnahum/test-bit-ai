import React from 'react';

/**
 * An empty container component that renders its children without any wrapper element.
 * @param {React.PropsWithChildren} props The component props.
 * @returns {React.ReactElement} The rendered children.
 */
export function EmptyContainer({ children }: React.PropsWithChildren): React.ReactElement {
  return <>{children}</>;
}
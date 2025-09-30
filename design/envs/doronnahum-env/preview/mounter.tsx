import React from 'react';
import { createMounter } from '@teambit/react.mounter';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';

/**
 * A provider that wraps component compositions with the Doronnahum theme.
 * This makes the theme's design tokens and styles available to all components during development and preview.
 * It is configured to default to Right-to-Left (RTL) text direction.
 * @param {object} props - The properties for the provider.
 * @param {React.ReactNode} props.children - The child components to be rendered within the theme.
 */
export function DoronnahumEnvProvider({ children }: { children: React.ReactNode }) {
  return <DoronnahumTheme initialDirection="rtl">{children}</DoronnahumTheme>;
}

/**
 * The entry point for the preview runtime.
 * It uses the 'createMounter' function to apply the 'DoronnahumEnvProvider' to all component compositions.
 * @see https://bit.dev/docs/react-env/component-previews#composition-mounter
 */
export default createMounter(DoronnahumEnvProvider) as any;
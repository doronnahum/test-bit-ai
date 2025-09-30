import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Signup } from './signup.js';

/**
 * The main composition for the Signup page.
 * It renders the component within the theme and a mock provider
 * to supply necessary contexts like routing and authentication.
 */
export const BasicSignupPage = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        {/* The Signup component is rendered fullscreen, so no additional wrapper is needed. */}
        <Signup />
      </MockProvider>
    </DoronnahumTheme>
  );
};
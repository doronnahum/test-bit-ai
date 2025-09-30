import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Flex } from '@doronnahum/design.layouts.flex';
import { Login } from './login.js';

/**
 * A basic composition showing the default login page.
 * The form is centered on the page, ready for user input.
 * The MockProvider simulates an unauthenticated state.
 */
export const BasicLoginPage = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <Login />
      </MockProvider>
    </DoronnahumTheme>
  );
};

/**
 * A composition showing the login form in a split-screen layout.
 * This demonstrates how the Login component can be integrated into a more complex page design,
 * alongside other visual elements like a background image.
 */
export const LoginPageWithImage = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <Flex style={{ height: '100vh', width: '100vw' }}>
          <Flex
            className="image-panel"
            style={{
              flex: 1,
              backgroundImage:
                'url("https://images.unsplash.com/photo-1582790327915-5dba872d2afb?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZSUyMGJsdWVwcmlntHxlbnwxfDB8fGJsdWV8MTc1OTE2Njc0OXww&ixlib=rb-4.1.0")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <Flex style={{ flex: 1, height: '100%' }}>
            <Login
              style={{
                minHeight: '100%',
                height: '100%',
                width: '100%',
              }}
            />
          </Flex>
        </Flex>
      </MockProvider>
      <style>{`
        @media (max-width: 768px) {
          .image-panel {
            display: none;
          }
        }
      `}</style>
    </DoronnahumTheme>
  );
};
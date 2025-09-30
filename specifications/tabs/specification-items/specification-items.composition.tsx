import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Flex } from '@doronnahum/design.layouts.flex';
import { Heading } from '@doronnahum/design.typography.heading';
import { SpecificationItems } from './specification-items.js';

export const InteractiveSpecificationManager = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <Flex
          flexDirection="column"
          gap="var(--spacing-large)"
          style={{
            padding: 'var(--spacing-xl)',
            backgroundColor: 'var(--colors-surface-background)',
            minHeight: 'calc(100vh - 48px)', // Account for composition padding
          }}
        >
          <Flex flexDirection="column" gap="var(--spacing-small)">
            <Heading level={2}>Project Specification Editor</Heading>
            <p
              style={{
                fontFamily: 'var(--typography-font-family)',
                color: 'var(--colors-text-secondary)',
                margin: 0,
                maxWidth: '70ch',
                fontSize: 'var(--typography-sizes-body-large)',
              }}
            >
              Manage all items in your construction specification. You can add,
              edit, and remove items from the list. The sidebar shows all
              current items, and the main area allows for editing the selected
              item or adding a new one.
            </p>
          </Flex>
          <SpecificationItems
            style={{
              border: '1px solid var(--borders-default-color)',
              height: '600px',
            }}
          />
        </Flex>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const EmptyStateExample = () => {
  // This composition assumes the MockProvider can be configured to return an empty list.
  // Since the API for MockProvider doesn't show this, we rely on the hook's internal mock logic.
  // In a real scenario, you might have a different mock setup for this case.
  return (
    <DoronnahumTheme>
      <MockProvider>
        <Flex
          flexDirection="column"
          gap="var(--spacing-large)"
          style={{
            padding: 'var(--spacing-xl)',
            backgroundColor: 'var(--colors-surface-background)',
          }}
        >
          <Heading level={3}>New Project Specification</Heading>
          <p
            style={{
              fontFamily: 'var(--typography-font-family)',
              color: 'var(--colors-text-secondary)',
              margin: 0,
            }}
          >
            Start building your specification by adding the first item.
          </p>
          <SpecificationItems
            style={{
              border: '1px solid var(--borders-default-color)',
            }}
          />
        </Flex>
      </MockProvider>
    </DoronnahumTheme>
  );
};
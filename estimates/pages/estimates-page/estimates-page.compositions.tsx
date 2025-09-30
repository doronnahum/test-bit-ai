import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockEstimates as createMockEstimates } from '@doronnahum/estimates.entities.estimate';
import { EstimatesPage } from './estimates-page.js';

// Convert full list of mock Estimate instances to plain objects for the component prop
const fullListOfPlainEstimates = createMockEstimates().map(est => est.toObject());

// A smaller list with just a couple of items
const partialListOfPlainEstimates = createMockEstimates().slice(0, 2).map(est => est.toObject());

/**
 * Demonstrates the EstimatesPage with a populated list of estimates.
 * It uses mock data to showcase how the list is rendered.
 */
export const EstimatesPageWithData = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <EstimatesPage mockEstimates={fullListOfPlainEstimates} />
      </MockProvider>
    </DoronnahumTheme>
  );
};

/**
 * Demonstrates the empty state of the EstimatesPage.
 * This is shown when the user has not created any estimates yet.
 * It provides a clear call-to-action to create the first one.
 */
export const EstimatesPageEmptyState = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <EstimatesPage mockEstimates={[]} />
      </MockProvider>
    </DoronnahumTheme>
  );
};

/**
 * Shows the layout with a smaller number of estimates.
 * This ensures the layout is flexible and looks good even with fewer items.
 */
export const EstimatesPageWithFewerItems = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <EstimatesPage mockEstimates={partialListOfPlainEstimates} />
      </MockProvider>
    </DoronnahumTheme>
  );
};
import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockEstimates as createMockEstimates, Estimate } from '@doronnahum/estimates.entities.estimate';
import { EstimatesSummaryPanel } from './estimates-summary-panel.js';

const mockData = createMockEstimates().map(est => {
  // Convert Estimate instance to a plain object to modify, then back to Estimate
  const plainEst = est.toObject();
  // Make mock data more relevant to user prompt
  plainEst.name = `דירה לדוגמה ${plainEst.id.substring(0, 4)}`;
  plainEst.totalCost = Math.floor(Math.random() * (2500000 - 800000 + 1) + 800000);
  return Estimate.from(plainEst);
});

export const EstimatesSummaryPanelWithData = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: '32px', maxWidth: '500px', backgroundColor: 'var(--colors-surface-background)' }}>
          <EstimatesSummaryPanel mockEstimates={mockData} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const EstimatesSummaryPanelEmptyState = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <div style={{ padding: '32px', maxWidth: '500px', backgroundColor: 'var(--colors-surface-background)' }}>
          <EstimatesSummaryPanel mockEstimates={[]} />
        </div>
      </MockProvider>
    </DoronnahumTheme>
  );
};
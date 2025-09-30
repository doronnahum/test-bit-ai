import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockEstimates } from '@doronnahum/estimates.entities.estimate';
import { AddToEstimateAction } from './add-to-estimate-action.js'; // Use barrel file for import

const [mockEstimate] = mockEstimates();

const CompositionWrapper = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      padding: '24px',
      fontFamily: 'var(--typography-font-family)',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    }}
  >
    {children}
  </div>
);

export const BasicAddToEstimateAction = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <CompositionWrapper>
          <AddToEstimateAction
            estimate={mockEstimate}
            specificationItemId="spec-item-123"
            finishLevel="standard"
            quantity={2}
          />
        </CompositionWrapper>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const AddToEstimateWithCallbacks = () => {
  const handleSuccess = () => {
    alert('Item added successfully!');
  };

  const handleError = (error: Error) => {
    alert(`An error occurred: ${error.message}`);
  };

  return (
    <DoronnahumTheme>
      <MockProvider>
        <CompositionWrapper>
          <div>
            <p style={{ color: 'var(--colors-text-secondary)', margin: '0 0 10px 0' }}>
              Clicking the button will trigger a success or error alert.
            </p>
            <AddToEstimateAction
              estimate={mockEstimate}
              specificationItemId="spec-item-456"
              finishLevel="premium"
              quantity={1}
              label="Add Premium Item"
              onSuccess={handleSuccess}
              onError={handleError}
            />
          </div>
        </CompositionWrapper>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const AddToEstimateForDifferentFinishLevels = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <CompositionWrapper>
          <div>
            <h3
              style={{
                margin: '0 0 8px 0',
                fontSize: 'var(--typography-sizes-heading-h5)',
              }}
            >
              Add "Exterior Walls" to Estimate
            </h3>
            <p style={{ color: 'var(--colors-text-secondary)', margin: 0 }}>
              Choose the desired finish level to add the item.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AddToEstimateAction
              estimate={mockEstimate}
              specificationItemId="exterior-walls-spec"
              finishLevel="economical"
              label="Add (Economical)"
              onSuccess={() => alert('Added Economical Walls')}
            />
            <AddToEstimateAction
              estimate={mockEstimate}
              specificationItemId="exterior-walls-spec"
              finishLevel="standard"
              label="Add (Standard)"
              onSuccess={() => alert('Added Standard Walls')}
            />
            <AddToEstimateAction
              estimate={mockEstimate}
              specificationItemId="exterior-walls-spec"
              finishLevel="quality"
              label="Add (Quality)"
              onSuccess={() => alert('Added Quality Walls')}
            />
            <AddToEstimateAction
              estimate={mockEstimate}
              specificationItemId="exterior-walls-spec"
              finishLevel="premium"
              label="Add (Premium)"
              onSuccess={() => alert('Added Premium Walls')}
            />
          </div>
        </CompositionWrapper>
      </MockProvider>
    </DoronnahumTheme>
  );
};
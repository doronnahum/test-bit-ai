import React from 'react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { GenerateReportAction } from './generate-report-action.js';
import type { Report } from './report-type.js';

const CompositionWrapper = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <DoronnahumTheme>
    <MockProvider>
      <div style={{
        padding: '32px',
        backgroundColor: 'var(--colors-surface-background)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        alignItems: 'center',
        border: '1px solid var(--borders-default-color)',
        borderRadius: 'var(--borders-radius-large)',
        fontFamily: 'var(--typography-font-family)'
      }}>
        <h3 style={{ margin: 0, fontSize: 'var(--typography-sizes-heading-h5)', color: 'var(--colors-text-default)' }}>{title}</h3>
        {children}
      </div>
    </MockProvider>
  </DoronnahumTheme>
);

const CompositionsContainer = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px' }}>
    {children}
  </div>
);

export const GenerateReportActionExamples = () => {
  const handleReportGenerated = (report: Report) => {
    // This callback is for supplementary actions. The component handles navigation.
    // This will not be triggered in this composition as we cannot mock a successful hook response.
    alert(`Success callback: Report ${report.id} was generated.`);
  };

  const handleError = (error: Error) => {
    // The hook will fail in this isolated environment, demonstrating error handling.
    alert(`Error callback: ${error.message}`);
  };

  return (
    <CompositionsContainer>
      <CompositionWrapper title="Default Report Button">
        <GenerateReportAction estimateId="est-001" />
      </CompositionWrapper>
      <CompositionWrapper title="Custom Labeled Button">
        <GenerateReportAction
          estimateId="est-002"
          label="Finalize and Generate"
        />
      </CompositionWrapper>
      <CompositionWrapper title="Action with Error Handling">
        <p style={{ fontSize: 'var(--typography-sizes-body-small)', color: 'var(--colors-text-secondary)', margin: 0, textAlign: 'center' }}>
          Clicking this button will trigger the `onError` callback because there's no backend.
        </p>
        <GenerateReportAction
          estimateId="est-003"
          onReportGenerated={handleReportGenerated}
          onError={handleError}
        />
      </CompositionWrapper>
    </CompositionsContainer>
  );
};
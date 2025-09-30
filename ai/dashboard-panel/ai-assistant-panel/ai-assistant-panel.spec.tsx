import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { AiAssistantPanel } from './ai-assistant-panel.js';

describe('AiAssistantPanel', () => {
  it('should render the AI consultant title', () => {
    render(
      <DoronnahumTheme>
        <MockProvider>
          <AiAssistantPanel />
        </MockProvider>
      </DoronnahumTheme>
    );
    expect(screen.getByText('AI Consultant')).toBeInTheDocument();
  });

  it('should render the AI consultant description', () => {
    render(
      <DoronnahumTheme>
        <MockProvider>
          <AiAssistantPanel />
        </MockProvider>
      </DoronnahumTheme>
    );
    expect(
      screen.getByText(/Get expert advice at any stage./i)
    ).toBeInTheDocument();
  });

  it('should render the "Consult the AI" button', () => {
    render(
      <DoronnahumTheme>
        <MockProvider>
          <AiAssistantPanel />
        </MockProvider>
      </DoronnahumTheme>
    );
    expect(
      screen.getByRole('button', { name: 'Consult the AI' })
    ).toBeInTheDocument();
  });
});
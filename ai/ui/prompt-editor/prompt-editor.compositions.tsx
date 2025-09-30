import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { PromptEditor, AiProvider } from './prompt-editor.js';

const handleSend = (prompt: string, provider: AiProvider) => {
  // In a real application, this would trigger an API call.
  // For composition purposes, we log the action to the console.
  console.log('Prompt Sent:', {
    provider,
    prompt,
  });
};

const CompositionWrapper = ({ children }: { children: React.ReactNode }) => (
  <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
    {children}
  </div>
);

export const BasicPromptEditor = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <CompositionWrapper>
          <PromptEditor onSendPrompt={handleSend} />
        </CompositionWrapper>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const PreconfiguredPromptEditor = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <CompositionWrapper>
          <PromptEditor
            onSendPrompt={handleSend}
            initialPrompt="Estimate the cost for a 120sqm house with a 'Standard' finish level, including a basement."
            initialProvider="openai"
          />
        </CompositionWrapper>
      </MockProvider>
    </DoronnahumTheme>
  );
};

export const DisabledPromptEditor = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <CompositionWrapper>
          <PromptEditor
            onSendPrompt={handleSend}
            initialPrompt="This editor is disabled while a response is being generated."
            disabled={true}
          />
        </CompositionWrapper>
      </MockProvider>
    </DoronnahumTheme>
  );
};
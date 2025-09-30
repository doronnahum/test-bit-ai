import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { AiAdviceButton } from './ai-advice-button.js';

describe('AiAdviceButton', () => {
  it('should render the button with the correct label', () => {
    const { container } = render(
      <MockProvider>
        <AiAdviceButton topic="Test Topic" label="Custom Label" />
      </MockProvider>
    );
    const button = container.querySelector('button');
    expect(button).toHaveTextContent('Custom Label');
  });

  it('should call onClick with the topic when the button is clicked', () => {
    const onClick = vi.fn();
    const topic = 'Test Topic';
    const { container } = render(
      <MockProvider>
        <AiAdviceButton topic={topic} onClick={onClick} />
      </MockProvider>
    );
    const button = container.querySelector('button');
    fireEvent.click(button as Element);
    expect(onClick).toHaveBeenCalledWith(topic);
  });

  it('should display tooltip content when hovered', () => {
    const tooltipContent = 'Test tooltip content';
    const { container } = render(
      <MockProvider>
        <AiAdviceButton topic="Test Topic" tooltipContent={tooltipContent} />
      </MockProvider>
    );
    const button = container.querySelector('button');
    // Ensure the button is in the document before triggering events
    expect(button).toBeInTheDocument(); 
    fireEvent.mouseEnter(button as Element);
    
    // Tooltip content is rendered inside a portal, so querying document.body might be needed,
    // or mock the Tooltip component if direct querying fails.
    // For now, assuming the Tooltip component renders it within the accessible DOM or has a direct class.
    // A more robust test would use screen.getByRole('tooltip') or similar if the Tooltip component supports it.
    const tooltip = document.body.querySelector('.tooltipContent'); // Assuming tooltip content gets a class
    expect(tooltip).toBeInTheDocument();
    expect(tooltip).toHaveTextContent(tooltipContent);
  });
});
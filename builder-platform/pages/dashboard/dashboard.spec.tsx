import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Dashboard } from './dashboard.js';
import styles from './dashboard.module.scss';

describe('Dashboard Component', () => {
  it('should render the title if provided', () => {
    const title = 'My Dashboard';
    const { container } = render(
      <MockProvider>
        <Dashboard title={title} />
      </MockProvider>
    );
    const titleElement = container.querySelector(`.${styles.title}`);
    expect(titleElement).toBeInTheDocument();
    expect(titleElement).toHaveTextContent(title);
  });

  it('should render default panels when no panels are provided', () => {
    const { container } = render(
      <MockProvider>
        <Dashboard />
      </MockProvider>
    );
    const panelCards = container.querySelectorAll(`.${styles.panelsGrid} > *`);
    expect(panelCards.length).toBeGreaterThan(0);
  });

  it('should render the provided panels', () => {
    const panels = [
      {
        name: 'test-panel',
        icon: <div>Test Icon</div>,
        title: 'Test Panel',
        description: 'Test Description',
        action: <button type="button">Test Action</button>,
      },
    ];
    const { container } = render(
      <MockProvider>
        <Dashboard panels={panels} />
      </MockProvider>
    );
    const panelCards = container.querySelectorAll(`.${styles.panelsGrid} > *`);
    expect(panelCards.length).toBe(1);
    expect(panelCards[0]).toBeInTheDocument();
  });
});
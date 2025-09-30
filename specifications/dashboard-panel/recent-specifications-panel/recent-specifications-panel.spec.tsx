import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { type SpecificationItem } from '@doronnahum/specifications.hooks.use-specifications';
import { RecentSpecificationsPanel } from './recent-specifications-panel.js';
import styles from './recent-specifications-panel.module.scss';

const mockRecentSpecs: SpecificationItem[] = [
  {
    id: 'spec-001',
    name: 'מפרט וילה בכפר שמריהו',
    description: 'מפרט מלא לבניית וילה יוקרתית.',
    quantity: 1,
    createdAt: '2023-10-20T10:00:00Z',
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
  },
];

describe('RecentSpecificationsPanel', () => {
  it('renders the panel title', () => {
    const { container } = render(
      <MockProvider>
          <RecentSpecificationsPanel title="Recent Specs" mockData={mockRecentSpecs} />
      </MockProvider>
    );
    const titleElement = container.querySelector('.title');
    expect(titleElement?.textContent).toBe('Recent Specs');
  });

  it('renders a list of specification items', () => {
    const { container } = render(
      <MockProvider>
          <RecentSpecificationsPanel mockData={mockRecentSpecs} />
      </MockProvider>
    );
    const listItem = container.querySelector(`.${styles.specItem}`);
    expect(listItem).toBeInTheDocument();
  });

  it('renders "No specifications found" when no data is provided', () => {
    const { container } = render(
      <MockProvider>
          <RecentSpecificationsPanel mockData={[]} />
      </MockProvider>
    );
    const emptyMessage = container.querySelector(`.${styles.empty}`);
    expect(emptyMessage?.textContent).toBe('No specifications found. Start by creating one.');
  });
});
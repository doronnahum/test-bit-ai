import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { Tabs } from './tabs.js';
import styles from './tabs.module.scss';
import type { TabItem } from './tab-item-type.js';

const tabsData: TabItem[] = [
  { label: 'Tab 1', content: <div>Content 1</div> },
  { label: 'Tab 2', content: <div>Content 2</div> },
  { label: 'Tab 3', content: <div>Content 3</div> },
];

describe('Tabs Component', () => {
  it('should render tabs correctly', () => {
    const { container } = render(
      <Tabs tabs={tabsData} />
    );

    expect(container.querySelectorAll(`.${styles.tabButton}`).length).toBe(tabsData.length);
  });

  it('should display the content of the active tab', () => {
    const { getByText, queryByText } = render(<Tabs tabs={tabsData} />);

    // Check that 'Content 1' is visible
    expect(getByText('Content 1')).toBeInTheDocument();
    expect(getByText('Content 1').parentElement).not.toHaveAttribute('hidden');

    // Check that 'Content 2' and 'Content 3' are not visible (hidden)
    expect(queryByText('Content 2')?.parentElement).toHaveAttribute('hidden');
    expect(queryByText('Content 3')?.parentElement).toHaveAttribute('hidden');
  });

  it('should switch tabs when a tab button is clicked', () => {
    const { getByText, queryByText } = render(<Tabs tabs={tabsData} />);

    // Click on 'Tab 2' button
    fireEvent.click(getByText('Tab 2'));

    // Check that 'Content 2' is now visible
    expect(getByText('Content 2')).toBeInTheDocument();
    expect(getByText('Content 2').parentElement).not.toHaveAttribute('hidden');

    // Check that 'Content 1' is now hidden
    expect(queryByText('Content 1')?.parentElement).toHaveAttribute('hidden');
    // Check that 'Content 3' remains hidden
    expect(queryByText('Content 3')?.parentElement).toHaveAttribute('hidden');
  });

  it('should apply defaultActiveTab prop correctly', () => {
    const { getByText, queryByText } = render(<Tabs tabs={tabsData} defaultActiveTab={1} />);

    // Check that 'Content 2' is visible by default
    expect(getByText('Content 2')).toBeInTheDocument();
    expect(getByText('Content 2').parentElement).not.toHaveAttribute('hidden');

    // Check that 'Content 1' and 'Content 3' are hidden
    expect(queryByText('Content 1')?.parentElement).toHaveAttribute('hidden');
    expect(queryByText('Content 3')?.parentElement).toHaveAttribute('hidden');
  });

  it('should only show the active tab panel', () => {
    const { getByText, container } = render(<Tabs tabs={tabsData} />);

    // Initially, only the first tab's content should be visible (not hidden)
    expect(container.querySelector('#tabs-component-panel-0')).not.toHaveAttribute('hidden');
    expect(container.querySelector('#tabs-component-panel-1')).toHaveAttribute('hidden');
    expect(container.querySelector('#tabs-component-panel-2')).toHaveAttribute('hidden');

    // Click on Tab 3 button
    fireEvent.click(getByText('Tab 3'));

    // Now, only the third tab's content should be visible
    expect(container.querySelector('#tabs-component-panel-0')).toHaveAttribute('hidden');
    expect(container.querySelector('#tabs-component-panel-1')).toHaveAttribute('hidden');
    expect(container.querySelector('#tabs-component-panel-2')).not.toHaveAttribute('hidden');
  });
});
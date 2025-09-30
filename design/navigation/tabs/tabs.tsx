import React, { useState } from 'react';
import classNames from 'classnames';
import type { TabItem } from './tab-item-type.js';
import styles from './tabs.module.scss';

export type TabsProps = {
  /**
   * An array of tab objects, where each object has a `label` and `content`.
   */
  tabs: TabItem[];

  /**
   * The index of the tab to be active upon initial render.
   * @default 0
   */
  defaultActiveTab?: number;

  /**
   * Custom className to apply to the root element.
   */
  className?: string;

  /**
   * Custom inline styles to apply to the root element.
   */
  style?: React.CSSProperties;
};

/**
 * A Tabs component for navigating between different sections of content.
 * It is accessible, responsive, and supports RTL layouts.
 */
export function Tabs({ tabs, defaultActiveTab = 0, className, style }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultActiveTab);

  // A simple prefix for generating unique IDs for ARIA attributes.
  const idPrefix = 'tabs-component';

  return (
    <div className={classNames(styles.tabs, className)} style={style}>
      <div className={styles.tabList} role="tablist" aria-label="Content tabs navigation">
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            id={`${idPrefix}-tab-${index}`}
            className={classNames(styles.tabButton, { [styles.activeTab]: activeTab === index })}
            onClick={() => setActiveTab(index)}
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`${idPrefix}-panel-${index}`}
            // Prevent announcing the tab content on focus, which can be verbose.
            tabIndex={activeTab === index ? 0 : -1}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          id={`${idPrefix}-panel-${index}`}
          className={styles.tabPanel}
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-${index}`}
          hidden={activeTab !== index}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
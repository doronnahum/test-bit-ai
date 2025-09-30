import type { ReactNode } from 'react';

/**
 * Defines the structure for a single tab item, including its label and content.
 */
export type TabItem = {
  /**
   * The text label to be displayed on the tab button.
   */
  label: string;

  /**
   * The content to be rendered within the tab panel when this tab is active.
   */
  content: ReactNode;
};
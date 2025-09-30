import type { ReactNode } from 'react';

/**
 * Defines the structure for a panel to be displayed on the dashboard.
 */
export type DashboardPanel = {
  /**
   * A unique identifier for the panel, used for the key prop.
   */
  name: string;

  /**
   * An icon element to be displayed prominently in the card.
   */
  icon: ReactNode;

  /**
   * The main title of the panel card.
   */
  title: string;

  /**
   * The descriptive text or main content of the card.
   */
  description: ReactNode;

  /**
   * An action element, like a button or link, placed at the bottom of the card.
   */
  action: ReactNode;
};
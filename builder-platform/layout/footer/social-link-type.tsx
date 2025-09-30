import type { ReactNode } from 'react';

/**
 * Defines the structure for a social media link in the footer.
 */
export type SocialLinkType = {
  /**
   * The icon component to display for the social media link.
   */
  icon: ReactNode;
  
  /**
   * The URL the social media link points to.
   */
  href: string;

  /**
   * The name of the social media platform for accessibility.
   */
  name: string;
};
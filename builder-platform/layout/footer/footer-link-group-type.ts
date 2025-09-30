import type { FooterLinkType } from './footer-link-type.js';

/**
 * Defines a group of links in the footer, with a title.
 */
export type FooterLinkGroupType = {
  /**
   * The title for the link group.
   */
  title: string;

  /**
   * An array of links belonging to this group.
   */
  links: FooterLinkType[];
};
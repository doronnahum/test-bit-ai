import type { ComponentType } from 'react';

/**
 * Defines the structure for a menu item in the user bar dropdown.
 */
export type UserBarMenuItem = {
  /**
   * The text to display for the menu item.
   */
  label: string;

  /**
   * The URL to navigate to when the item is clicked.
   */
  href: string;

  /**
   * Optional icon to display next to the label.
   */
  icon?: ComponentType;

  /**
   * Roles required to see this menu item. If empty or undefined, the item is public.
   */
  allowedRoles?: string[];
};
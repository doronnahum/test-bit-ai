import React, { useState } from 'react';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import { Avatar } from '@doronnahum/design.content.avatar';
import { Link } from '@doronnahum/design.navigation.link';
import { Dropdown } from '@doronnahum/design.overlays.dropdown';
import type { User } from '@doronnahum/builder-platform.entities.user';
import { useAuth } from '@doronnahum/builder-platform.hooks.use-auth';

import { ChevronDownIcon } from './chevron-down-icon.js';
import styles from './user-bar.module.scss';
import type { UserBarMenuItem } from './user-bar-menu-item-type.js';

export type UserBarProps = {
  /**
   * A list of menu items to display in the dropdown for a logged-in user.
   */
  menuItems?: UserBarMenuItem[];
  /**
   * An optional user object to use for testing or isolated environments.
   * This will be passed to the `useAuth` hook.
   */
  mockUser?: User;
  /**
   * Additional class name for the root element.
   */
  className?: string;
  /**
   * Additional inline styles for the root element.
   */
  style?: React.CSSProperties;
};

/**
 * A user bar component for application headers. It displays authentication status and actions.
 * When a user is logged in, it shows their avatar and a dropdown menu.
 * When logged out, it shows login and sign-up calls to action.
 */
export function UserBar({
  menuItems = [],
  mockUser,
  className,
  style,
}: UserBarProps) {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout, loading } = useAuth(mockUser);

  const handleLogout = async () => {
    try {
      await logout();
      setDropdownOpen(false); // Close dropdown on successful logout
    } catch (error) {
      // It's good practice to handle potential errors from the logout function
      console.error('Logout failed:', error);
    }
  };

  // Filter menu items based on the current user's roles.
  const filteredMenuItems = user
    ? menuItems.filter((item) => {
        if (!item.allowedRoles || item.allowedRoles.length === 0) {
          return true; // Item is public, no specific roles required.
        }
        if (!user.roles || user.roles.length === 0) {
          return false; // Item requires roles, but the user has none.
        }
        // Check if the user has at least one of the required roles.
        return item.allowedRoles.some((role) => user.roles?.includes(role));
      })
    : [];

  // Render logged-out state while loading or if the user is not authenticated.
  // This prevents layout shifts and provides a consistent initial view.
  if (loading || !user) {
    return (
      <div
        className={classNames(styles.userBar, styles.loggedOutState, className)}
        style={style}
      >
        <Link href="/login" className={styles.loginLink}>
          Login
        </Link>
        <Button href="/signup" appearance="primary">
          Get started
        </Button>
      </div>
    );
  }

  // Render the logged-in state if a user object exists.
  return (
    <div
      className={classNames(styles.userBar, styles.loggedInState, className)}
      style={style}
    >
      <Dropdown
        open={isDropdownOpen}
        onClick={() => setDropdownOpen((prevState) => !prevState)}
        openPosition="bottom-right"
        placeholder={
          <div className={styles.avatarTrigger}>
            <Avatar src={user.imageUrl} name={user.username} size="small" />
            <ChevronDownIcon />
          </div>
        }
      >
        <div className={styles.dropdownContent}>
          <div className={styles.userInfo}>
            <div className={styles.username}>{user.username}</div>
            <div className={styles.email}>{user.email}</div>
          </div>
          {filteredMenuItems.length > 0 && (
            <ul className={styles.menuList}>
              {filteredMenuItems.map((item) => (
                <li key={item.href} className={styles.menuItem}>
                  <Link href={item.href} onClick={() => setDropdownOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className={styles.logoutButtonWrapper}>
            <Button
              appearance="tertiary"
              onClick={handleLogout}
              className={styles.logoutButton}
            >
              Logout
            </Button>
          </div>
        </div>
      </Dropdown>
    </div>
  );
}
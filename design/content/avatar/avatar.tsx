import type { CSSProperties } from 'react';
import React from 'react';
import classNames from 'classnames';

import styles from './avatar.module.scss';
import { UserIcon } from './user-icon.js';

/**
 * Defines the possible sizes for the Avatar.
 */
export type AvatarSize = 'small' | 'medium' | 'large' | 'xl';

export type AvatarProps = {
  /**
   * The URL of the image to display.
   */
  src?: string;
  /**
   * Alt text for the image, for accessibility.
   */
  alt?: string;
  /**
   * The name of the user. Used to generate initials if no src is provided.
   */
  name?: string;
  /**
   * The size of the avatar.
   * @default 'medium'
   */
  size?: AvatarSize;
  /**
   * Additional class name for custom styling.
   */
  className?: string;
  /**
   * Inline styles for the avatar container.
   */
  style?: CSSProperties;
};

function getInitials(name: string): string {
  const nameParts = name.trim().split(' ').filter(Boolean);
  if (nameParts.length === 0) {
    return '';
  }
  if (nameParts.length === 1) {
    return nameParts[0].charAt(0).toUpperCase();
  }
  const firstInitial = nameParts[0].charAt(0);
  const lastInitial = nameParts[nameParts.length - 1].charAt(0);
  return `${firstInitial}${lastInitial}`.toUpperCase();
}

/**
 * A component to display a user's avatar image or initials.
 * It provides a visually appealing circular representation of a user, often used for profiles or AI assistants.
 */
export function Avatar({
  src,
  alt = 'User Avatar',
  name,
  size = 'medium',
  className,
  style,
}: AvatarProps): React.JSX.Element {
  const avatarClasses = classNames(styles.avatar, styles[size], className);

  const renderContent = () => {
    if (src) {
      return <img src={src} alt={alt} className={styles.image} />;
    }
    if (name) {
      const initials = getInitials(name);
      return initials ? <span className={styles.initials}>{initials}</span> : <UserIcon className={styles.icon} />;
    }
    return <UserIcon className={styles.icon} />;
  };

  return (
    <div className={avatarClasses} style={style} data-testid="avatar">
      {renderContent()}
    </div>
  );
}
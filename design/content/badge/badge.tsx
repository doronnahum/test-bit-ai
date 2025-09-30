import type { ReactNode, CSSProperties } from 'react';
import classNames from 'classnames';
import styles from './badge.module.scss';

/**
 * Defines the visual style of the badge.
 * 'default': Solid background color.
 * 'subtle': A lighter, less prominent background.
 * 'outline': Transparent background with a colored border.
 * 'ghost': Transparent background, text only.
 */
export type BadgeVariant = 'default' | 'subtle' | 'outline' | 'ghost';

/**
 * Defines the size of the badge.
 * 'small': Compact size.
 * 'medium': Standard size.
 * 'large': Larger, more prominent size.
 */
export type BadgeSize = 'small' | 'medium' | 'large';

/**
 * Defines the color palette of the badge, mapping to theme colors.
 */
export type BadgeColor =
  | 'primary'
  | 'secondary'
  | 'positive'
  | 'negative'
  | 'warning'
  | 'info'
  | 'economical'
  | 'standard'
  | 'quality'
  | 'premium';

export type BadgeProps = {
  /**
   * The text content to be displayed inside the badge.
   */
  label: string;

  /**
   * An optional icon element to display before the label.
   */
  icon?: ReactNode;

  /**
   * The visual style of the badge.
   * @default 'default'
   */
  variant?: BadgeVariant;

  /**
   * The size of the badge.
   * @default 'medium'
   */
  size?: BadgeSize;

  /**
   * The color scheme of the badge.
   * @default 'primary'
   */
  color?: BadgeColor;

  /**
   * An additional class name to apply to the badge for custom styling.
   */
  className?: string;

  /**
   * An object of inline styles to apply to the badge.
   */
  style?: CSSProperties;
};

/**
 * A versatile and visually distinct badge component for displaying statuses, labels, or categories.
 * It offers various styles, sizes, and colors to suit different contexts.
 */
export function Badge({
  label,
  icon,
  variant = 'default',
  size = 'medium',
  color = 'primary',
  className,
  style,
}: BadgeProps) {
  return (
    <div
      className={classNames(
        styles.badge,
        styles[variant],
        styles[size],
        styles[color],
        className
      )}
      style={style}
    >
      {icon ? <span className={styles.icon}>{icon}</span> : null}
      <span className={styles.label}>{label}</span>
    </div>
  );
}
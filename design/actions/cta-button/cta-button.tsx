import React from 'react';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import styles from './cta-button.module.scss';

// A simple, self-contained SVG icon for a decorative effect.
const SparkleIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={styles.sparkleIcon}
    aria-hidden="true"
  >
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
  </svg>
);

export type CtaButtonProps = {
  /**
   * The content to be displayed inside the button.
   */
  children?: React.ReactNode;
  /**
   * The function to be called when the button is clicked.
   */
  onClick?: (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => void;
  /**
   * The URL to navigate to when the button is clicked. Renders an anchor tag.
   */
  href?: string;
  /**
   * If true, the button will be disabled and non-interactive.
   */
  disabled?: boolean;
  /**
   * Additional class names to apply to the button's container.
   */
  className?: string;
  /**
   * Additional inline styles to apply to the button's container.
   */
  style?: React.CSSProperties;
};

/**
 * A visually compelling Call-to-Action button designed to grab user attention.
 * It features a glowing effect and interactive animations to encourage clicks.
 */
export function CtaButton({
  children,
  onClick,
  href,
  disabled,
  className,
  style,
}: CtaButtonProps) {
  return (
    <div className={classNames(styles.ctaContainer, className)} style={style}>
      <Button
        onClick={onClick}
        href={href}
        disabled={disabled}
        appearance="primary"
        className={styles.ctaButton}
      >
        <SparkleIcon />
        <span>{children}</span>
      </Button>
    </div>
  );
}
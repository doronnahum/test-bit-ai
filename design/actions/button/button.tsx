import React, { type ReactNode, type MouseEvent } from 'react';
import { Link } from '@doronnahum/design.navigation.link';
import classNames from 'classnames';
import styles from './button.module.scss';

export type ButtonProps = {
  /**
   * The content to be displayed inside the button.
   */
  children?: ReactNode;
  /**
   * The function to be called when the button is clicked.
   */
  onClick?: (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  /**
   * The native button type attribute.
   * @default 'button'
   */
  type?: 'button' | 'submit' | 'reset';
  /**
   * The URL to navigate to when the button is clicked. Renders an anchor tag.
   */
  href?: string;
  /**
   * If true, the button will be disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
  /**
   * If true, the link will open in a new tab. Only applicable when `href` is provided.
   * @default false
   */
  external?: boolean;
  /**
   * The visual style of the button.
   * @default 'primary'
   */
  appearance?: 'primary' | 'secondary' | 'tertiary';
  /**
   * Additional class names to apply to the button.
   */
  className?: string;
  /**
   * Additional inline styles to apply to the button.
   */
  style?: React.CSSProperties;
};

export function Button({
  children,
  onClick,
  type = 'button',
  href,
  disabled = false,
  external = false,
  appearance = 'primary',
  className,
  style,
}: ButtonProps) {
  const buttonClasses = classNames(
    styles.button,
    styles[appearance],
    { [styles.disabled]: disabled },
    className
  );

  const handleClick = (
    event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    if (onClick) {
      onClick(event);
    }
  };

  return href ? (
    <Link
      href={href}
      external={external}
      className={buttonClasses}
      onClick={handleClick}
      // The `Link` component from @doronnahum/design.navigation.link does not support a `style` prop directly.
      // Apply style through className if possible or ensure it's not passed if not supported.
      // For now, removing the style prop as per error message.
      // style={style} 
    >
      {children}
    </Link>
  ) : (
    <button
      type={type}
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  );
}
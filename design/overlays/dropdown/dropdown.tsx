import React from 'react';
import styles from './dropdown.module.scss';

// Manual classNames utility to adhere to package restrictions
function combineClassNames(...args: (string | undefined | null | Record<string, boolean>)[]) {
  const classes: string[] = [];
  for (const arg of args) {
    if (typeof arg === 'string' && arg) {
      classes.push(arg);
    } else if (typeof arg === 'object' && arg !== null) {
      for (const key in arg) {
        if (Object.prototype.hasOwnProperty.call(arg, key) && arg[key]) {
          classes.push(key);
        }
      }
    }
  }
  return classes.join(' ');
}

/**
 * Defines the positioning of the dropdown content relative to the placeholder.
 */
export type DropdownPosition = 'bottom-left' | 'bottom-right';

export type DropdownProps = {
  /**
   * The component that triggers the dropdown. It is always visible.
   */
  placeholder: React.ReactNode;

  /**
   * The content to be displayed inside the dropdown overlay.
   */
  children: React.ReactNode;

  /**
   * Controls the visibility of the dropdown. Set to true to open, false to close.
   */
  open: boolean;

  /**
   * Specifies the position where the dropdown content will open.
   * @default 'bottom-left'
   */
  openPosition?: DropdownPosition;

  /**
   * Event handler called when the placeholder is clicked.
   * This is attached to the root element wrapping the placeholder.
   */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;

  /**
   * Optional class name to be applied to the root element of the component.
   */
  className?: string;

  /**
   * Optional inline styles to be applied to the root element.
   */
  style?: React.CSSProperties;
};

/**
 * A flexible and accessible dropdown component that renders interactive content
 * within a visually distinct, animated overlay.
 */
export function Dropdown({
  placeholder,
  children,
  open,
  openPosition = 'bottom-left',
  onClick,
  className,
  style,
}: DropdownProps) {
  const positionClassName = openPosition === 'bottom-right' ? styles.bottomRight : styles.bottomLeft;

  return (
    <div
      className={combineClassNames(styles.dropdown, className)}
      style={style}
      onClick={onClick}
      aria-haspopup="listbox"
      aria-expanded={open}
    >
      <div className={styles.placeholder}>{placeholder}</div>

      <div
        className={combineClassNames(styles.content, positionClassName, { [styles.open]: open })}
        aria-hidden={!open}
        role="listbox"
      >
        {children}
      </div>
    </div>
  );
}
import React from 'react';
import classNames from 'classnames';
import { Icon, type IconProps } from '@doronnahum/design.content.icon';
import styles from './add.module.scss';

/**
 * Defines the props for the Add icon component.
 * It inherits all properties from the base Icon component, allowing for customization
 * of size, color, and other SVG attributes.
 */
export type AddProps = IconProps;

/**
 * Renders an Add (plus) icon.
 * This component is a specialized version of the base Icon component,
 * pre-configured with the SVG path for an add symbol.
 * It's designed to be used for actions like adding new items or creating new entries.
 *
 * @param {AddProps} props - The properties to apply to the icon, which are passed down to the base Icon component.
 * @returns {React.JSX.Element} The rendered Add icon component.
 * @example
 * // Renders a primary-colored Add icon of size 32
 * <Add size={32} fill="var(--colors-primary)" />
 *
 * @example
 * // Renders a clickable Add icon with default styling
 * <Add onClick={() => console.log('Add clicked!')} />
 */
export function Add({ className, 'aria-label': ariaLabel, role = 'img', ...rest }: AddProps): React.JSX.Element {
  return (
    <Icon
      className={classNames(styles.add, className)}
      role={role}
      aria-label={ariaLabel || 'Add'} // Provide a default aria-label if not explicitly passed
      {...rest}
    >
      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
    </Icon>
  );
}
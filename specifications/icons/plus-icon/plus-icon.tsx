import React from 'react';
import classNames from 'classnames';
import { Icon, type IconProps } from '@doronnahum/design.content.icon';
import styles from './plus-icon.module.scss';

/**
 * Renders a plus icon, built on top of the base Icon component.
 * This component is used to signify actions such as 'add', 'create', or 'expand'.
 * It inherits all properties from the base Icon, allowing for customization of size, color, and more.
 * @param {IconProps} props - The properties for the icon, inherited from the base Icon component. Note that the `children` prop will be ignored as the path is defined internally.
 */
export function PlusIcon({ className, ...rest }: IconProps): React.JSX.Element {
  return (
    <Icon {...rest} className={classNames(styles.plusIcon, className)} role="img">
      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
    </Icon>
  );
}
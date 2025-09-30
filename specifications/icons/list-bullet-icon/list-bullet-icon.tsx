import React from 'react';
import classNames from 'classnames';
import { Icon, type IconProps } from '@doronnahum/design.content.icon';
import styles from './list-bullet-icon.module.scss';

/**
 * Defines the properties for the ListBulletIcon component.
 * This extends the base IconProps, allowing for all standard icon customizations.
 */
export type ListBulletIconProps = IconProps;

/**
 * Renders a list bullet icon, composed from the base Icon component.
 * This component is useful for representing lists or specification items in the UI.
 * @param {ListBulletIconProps} props - The props for the component, inherited from IconProps.
 * @returns {React.JSX.Element} The rendered list bullet icon.
 */
export function ListBulletIcon({
  className,
  ...rest
}: ListBulletIconProps): React.JSX.Element {
  return (
    <Icon
      className={classNames(styles.listBulletIcon, className)}
      {...rest}
    >
      <path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zM4 4.5c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zM8 19h12v-2H8v2zm0-5h12v-2H8v2zm0-7v2h12V7H8z" />
    </Icon>
  );
}
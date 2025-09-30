import type { JSX } from 'react';
import { Icon, type IconProps } from '@doronnahum/design.content.icon';

/**
 * Props for the AddIcon component.
 * Inherits all properties from the base Icon component, allowing for customization of size, color, and other SVG attributes.
 */
export type AddIconProps = IconProps;

/**
 * Renders a standard "add" (plus) icon.
 * This component is built on top of the base Icon component and can be customized with the same properties.
 * It is commonly used for actions like creating new items or adding to a list.
 * @param props The properties to pass to the underlying Icon component.
 * @returns A JSX element representing the add icon.
 */
export function AddIcon(props: AddIconProps): JSX.Element {
  return (
    <Icon {...props}>
      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
    </Icon>
  );
}
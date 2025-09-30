import type { SVGAttributes } from 'react';
import React from 'react';
import classNames from 'classnames';
import { Icon } from '@doronnahum/design.content.icon';
import styles from './calculator-icon.module.scss';

export type CalculatorIconProps = Omit<SVGAttributes<SVGSVGElement>, 'children'> & {
  /**
   * The size of the icon in pixels. Controls both width and height.
   * @default 24
   */
  size?: number | string;
  /**
   * Additional class name to apply to the SVG element.
   */
  className?: string;
};


/**
 * A component that renders a calculator icon, a visual representation of calculation or estimation.
 * This icon is composed using the base Icon component for consistency across the design system.
 * @param props The properties for the icon, such as size, color, and other SVG attributes.
 */
export function CalculatorIcon({ className, ...rest }: CalculatorIconProps): React.JSX.Element {
  return (
    <Icon {...rest} className={classNames(styles.calculatorIcon, className)}>
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-2h2v2zm0-4H7v-2h2v2zm4 4h-2v-2h2v2zm0-4h-2v-2h2v2zm4 4h-2v-2h2v2zm0-4h-2v-2h2v2zm-4-4H7V7h10v2z" />
    </Icon>
  );
}
import { Icon } from '@doronnahum/design.content.icon';
import React, { type SVGAttributes } from 'react';
import styles from './document-report.module.scss';

/**
 * Defines the properties for the DocumentReport icon component.
 * It allows for customization of common SVG attributes like size and color.
 */
export type DocumentReportProps = {
  /**
   * An additional class name to apply to the icon's root SVG element.
   */
  className?: string;
  /**
   * The size of the icon, controlling both width and height. Can be a number (in pixels) or a string.
   * @default 24
   */
  size?: number | string;
} & SVGAttributes<SVGSVGElement>;

/**
 * A component that renders a document report icon.
 * It is composed using the base Icon component and provides a specific visual representation for a report,
 * suitable for use in navigation, buttons, or informational displays.
 * @param {DocumentReportProps} props The props for the component, allowing customization of size, color, and other SVG attributes.
 */
export function DocumentReport({ className, ...rest }: DocumentReportProps) {
  return (
    <Icon
      className={`${styles.documentReport} ${className || ''}`.trim()}
      {...rest}
    >
      <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2H18c1.1 0 2-.9 2-2V8l-6-6zM16 18H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
    </Icon>
  );
}
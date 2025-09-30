import type { CSSProperties, ElementType, ReactNode } from 'react';
import classNames from 'classnames';
import styles from './flex.module.scss';

// CSS property types for better type safety and autocompletion.
type FlexDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';
type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';
type JustifyContent =
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';
type AlignItems = 'stretch' | 'flex-start' | 'flex-end' | 'center' | 'baseline';
type AlignContent =
  | 'stretch'
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around';
type AlignSelf =
  | 'auto'
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'baseline'
  | 'stretch';

/**
 * Props for the Flex component.
 */
export type FlexProps = {
  /**
   * The content rendered inside the flex container.
   */
  children?: ReactNode;

  /**
   * Custom CSS class to apply to the root element.
   */
  className?: string;

  /**
   * Inline styles to apply to the root element.
   * Useful for dynamic styles or quick overrides.
   */
  style?: CSSProperties;

  /**
   * The HTML element or React component to use for the root element.
   * Defaults to 'div'.
   */
  component?: ElementType;

  /**
   * Sets the display property of the container.
   * Defaults to 'flex'.
   */
  display?: 'flex' | 'inline-flex';

  /**
   * Sets the direction of the main axis, determining how flex items are placed.
   * In a right-to-left (RTL) context, 'row' will place items from right to left.
   */
  flexDirection?: FlexDirection;

  /**
   * Controls whether flex items wrap onto multiple lines.
   */
  flexWrap?: FlexWrap;

  /**
   * Aligns flex items along the main axis.
   */
  justifyContent?: JustifyContent;

  /**
   * Aligns flex items along the cross axis.
   */
  alignItems?: AlignItems;

  /**
   * Aligns the lines of a multi-line flex container.
   */
  alignContent?: AlignContent;

  /**
   * A shorthand property for flex-grow, flex-shrink, and flex-basis.
   */
  flex?: string | number;

  /**
   * Defines how much a flex item can grow.
   */
  flexGrow?: number;

  /**
   * Defines how much a flex item can shrink.
   */
  flexShrink?: number;

  /**
   * The initial size of a flex item.
   */
  flexBasis?: string | number;

  /**
   * Defines the gap between flex items.
   */
  gap?: string | number;

  /**
   * Defines the gap between rows in a multi-line container.
   */
  rowGap?: string | number;

  /**
   * Defines the gap between columns.
   */
  columnGap?: string | number;

  /**
   * Overrides the container's align-items value for a single flex item.
   */
  alignSelf?: AlignSelf;

  /**
   * Sets the order of a flex item.
   */
  order?: number;
} & React.HTMLAttributes<HTMLElement>;

/**
 * A flexible layout component for arranging items in rows or columns.
 * It provides a convenient API for controlling flexbox properties.
 * This component is RTL-aware by default due to the nature of CSS Flexbox.
 * @param {FlexProps} props The props for the Flex component.
 */
export function Flex({
  children,
  className,
  style,
  component: Component = 'div',
  display,
  flexDirection,
  flexWrap,
  justifyContent,
  alignItems,
  alignContent,
  flex,
  flexGrow,
  flexShrink,
  flexBasis,
  gap,
  rowGap,
  columnGap,
  alignSelf,
  order,
  ...rest
}: FlexProps) {
  // Combines prop-based styles with any explicitly passed `style` object.
  const combinedStyles: CSSProperties = {
    display,
    flexDirection,
    flexWrap,
    justifyContent,
    alignItems,
    alignContent,
    flex,
    flexGrow,
    flexShrink,
    flexBasis,
    gap,
    rowGap,
    columnGap,
    alignSelf,
    order,
    ...style,
  };

  return (
    <Component
      {...rest}
      className={classNames(styles.flex, className)}
      style={combinedStyles}
    >
      {children}
    </Component>
  );
}
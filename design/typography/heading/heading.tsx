import React from 'react';
import classNames from 'classnames';
import styles from './heading.module.scss';

export type HeadingProps = {
  /**
   * The semantic heading level (1-6).
   * This determines the underlying HTML tag rendered (e.g., 1 results in <h1>).
   */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * The visual appearance level of the heading (1-6).
   * This allows for decoupling the visual hierarchy from the semantic structure.
   * If not provided, it defaults to the semantic `level`.
   */
  visualLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * The content to be displayed within the heading.
   */
  children?: React.ReactNode;
  /**
   * An optional CSS class name to apply to the heading element.
   */
  className?: string;
  /**
   * An optional style object to apply to the heading element.
   */
  style?: React.CSSProperties;
};

export function Heading({
  level,
  visualLevel,
  children,
  className,
  style,
}: HeadingProps) {
  const Component = `h${level}` as keyof React.JSX.IntrinsicElements;
  const displayLevel = visualLevel || level;

  return (
    <Component
      className={classNames(
        styles.heading,
        styles[`level${displayLevel}`],
        className
      )}
      style={style}
    >
      {children}
    </Component>
  );
}
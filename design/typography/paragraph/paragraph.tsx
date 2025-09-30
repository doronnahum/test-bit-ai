import type { ReactNode } from 'react';
import classNames from 'classnames';
import styles from './paragraph.module.scss';

export type ParagraphProps = {
  /**
   * The HTML element to render.
   * @default 'p'
   */
  element?: 'p' | 'span' | 'div';

  /**
   * The content of the paragraph.
   */
  children?: ReactNode;

  /**
   * Additional class name for custom styling.
   */
  className?: string;

  /**
   * Inline styles for the paragraph element.
   */
  style?: React.CSSProperties;
};

/**
 * A versatile and accessible paragraph component that prioritizes
 * readability and consistent typography, with support for Hebrew (RTL).
 */
export function Paragraph({
  element: Component = 'p',
  children,
  className,
  style,
}: ParagraphProps) {
  return (
    <Component className={classNames(styles.paragraph, className)} style={style}>
      {children}
    </Component>
  );
}
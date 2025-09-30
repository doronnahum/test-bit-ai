import React from 'react';
import styles from './tooltip.module.scss';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export type TooltipProps = {
  /**
   * The content to be displayed inside the tooltip.
   */
  content: React.ReactNode;

  /**
   * The element that triggers the tooltip on hover.
   */
  children: React.ReactNode;

  /**
   * The position of the tooltip relative to the trigger element.
   */
  position?: TooltipPosition;

  /**
   * A class to apply to the tooltip container.
   */
  className?: string;

  /**
   * Custom inline styles.
   */
  style?: React.CSSProperties;
};

/**
 * A component that displays a short, informative message when a user hovers over an element.
 * It's designed to be lightweight and fully CSS-driven for optimal performance.
 */
export function Tooltip({
  content,
  children,
  position = 'top',
  className,
  style,
}: TooltipProps): React.JSX.Element {
  const containerClasses = `${styles.tooltipContainer} ${className || ''}`.trim();
  const contentClasses = `${styles.tooltipContent} ${styles[position]}`;

  return (
    <div
      className={containerClasses}
      style={style}
      tabIndex={0}
    >
      {children}
      {content ? (
        <div
          className={contentClasses}
          role="tooltip"
        >
          {content}
        </div>
      ) : null}
    </div>
  );
}
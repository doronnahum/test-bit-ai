import React, { type ReactNode } from 'react';
import { Card } from '@doronnahum/design.content.card';
import classNames from 'classnames';
import styles from './panel-card.module.scss';

export type PanelCardProps = {
  /**
   * An icon element to be displayed prominently in the card.
   * For best results, pass an SVG element.
   */
  icon?: ReactNode;

  /**
   * The main title of the panel card.
   */
  title: string;

  /**
   * The descriptive text or main content of the card.
   */
  description: ReactNode;

  /**
   * An action element, like a button or link, placed at the bottom of the card.
   */
  action?: ReactNode;

  /**
   * Additional CSS class name(s) to apply to the component.
   */
  className?: string;

  /**
   * Inline CSS styles to apply to the component.
   */
  style?: React.CSSProperties;
};

/**
 * A PanelCard component for displaying key information and actions on a dashboard.
 * It is built upon the base Card component and adds a distinct, modern style suitable for panels.
 */
export function PanelCard({
  icon,
  title,
  description,
  action,
  className,
  style,
}: PanelCardProps) {
  return (
    <Card
      variant="default"
      interactive
      className={classNames(styles.panelCard, className)}
      style={style}
      header={icon ? <div className={styles.iconWrapper}>{icon}</div> : undefined}
      title={title}
      footer={
        action ? (
          <div className={styles.actionWrapper}>{action}</div>
        ) : undefined
      }
    >
      <div className={styles.description}>{description}</div>
    </Card>
  );
}
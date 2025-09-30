import React from 'react';

import type { CardVariant } from './card-variant-type.js';
import styles from './card.module.scss';

export type CardProps = {
  /**
   * The main content of the card.
   */
  children?: React.ReactNode;

  /**
   * An optional title displayed at the top of the card's content area.
   */
  title?: string;

  /**
   * The visual style variant of the card.
   */
  variant?: CardVariant;

  /**
   * Optional content to be rendered in the header section of the card.
   */
  header?: React.ReactNode;

  /**
   * Optional content to be rendered in the footer section of the card.
   */
  footer?: React.ReactNode;

  /**
   * URL for an optional image to be displayed at the top of the card.
   */
  image?: string;

  /**
   * Alt text for the image, crucial for accessibility.
   */
  imageAlt?: string;

  /**
   * If true, adds hover effects to indicate interactivity.
   */
  interactive?: boolean;

  /**
   * Additional class name(s) for custom styling.
   */
  className?: string;

  /**
   * Inline styles for the root element.
   */
  style?: React.CSSProperties;
};

export function Card({
  children,
  title,
  variant = 'elevated',
  header,
  footer,
  image,
  imageAlt = 'Card image',
  interactive = false,
  className,
  style,
}: CardProps) {
  const hasContent = title || children;

  const cardClasses = `${styles.card} ${styles[variant]} ${interactive ? styles.interactive : ''} ${className || ''}`.trim();

  return (
    <div
      className={cardClasses}
      style={style}
    >
      {image ? (
        <div className={styles.imageContainer}>
          <img src={image} alt={imageAlt} className={styles.image} />
        </div>
      ) : null}

      {header ? <header className={styles.header}>{header}</header> : null}

      {hasContent ? (
        <div className={styles.content}>
          {title ? <h3 className={styles.title}>{title}</h3> : null}
          {children}
        </div>
      ) : null}

      {footer ? <footer className={styles.footer}>{footer}</footer> : null}
    </div>
  );
}
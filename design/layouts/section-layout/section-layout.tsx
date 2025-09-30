import type { ReactNode, CSSProperties } from 'react';
import classNames from 'classnames';
import { Heading } from '@doronnahum/design.typography.heading';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import styles from './section-layout.module.scss';

export type SectionLayoutProps = {
  /**
   * The main content of the section.
   */
  children?: ReactNode;

  /**
   * A small introductory text, rendered above the title.
   */
  caption?: ReactNode;

  /**
   * The main title of the section.
   */
  title?: ReactNode;

  /**
   * A subtitle or descriptive text rendered below the title.
   */
  subtitle?: ReactNode;

  /**
   * Additional class name for custom styling.
   */
  className?: string;

  /**
   * Inline styles for the section container.
   */
  style?: CSSProperties;
};

/**
 * A visually striking, adaptable page section component that elevates content presentation.
 * It provides a consistent layout structure with an optional header (caption, title, subtitle) and a content area.
 */
export function SectionLayout({
  children,
  caption,
  title,
  subtitle,
  className,
  style,
}: SectionLayoutProps) {
  const hasHeader = caption || title || subtitle;

  return (
    <section
      className={classNames(styles.sectionLayout, className)}
      style={style}
    >
      {hasHeader ? (
        <header className={styles.header}>
          {caption ? (
            <Paragraph element="span" className={styles.caption}>
              {caption}
            </Paragraph>
          ) : null}
          {title ? (
            <Heading level={2} visualLevel={1} className={styles.title}>
              {title}
            </Heading>
          ) : null}
          {subtitle ? (
            <Paragraph className={styles.subtitle}>{subtitle}</Paragraph>
          ) : null}
        </header>
      ) : null}
      {children ? <div className={styles.content}>{children}</div> : null}
    </section>
  );
}
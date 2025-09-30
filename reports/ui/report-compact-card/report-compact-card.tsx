import React from 'react';
import classNames from 'classnames';
import { Card } from '@doronnahum/design.content.card';
import { Link } from '@doronnahum/design.navigation.link';
import { Heading } from '@doronnahum/design.typography.heading';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import { Report } from '@doronnahum/reports.entities.report';
import styles from './report-compact-card.module.scss';

export type ReportCompactCardProps = {
  /**
   * The report entity to display.
   * This object contains all the data for the report.
   */
  report: Report;
  /**
   * Optional class name for custom styling of the root element.
   */
  className?: string;
  /**
   * Optional inline styles for the root element.
   */
  style?: React.CSSProperties;
};

/**
 * A compact report card component optimized for panels and dashboards.
 * It displays a report's title and a truncated description, with the entire
 * card acting as a link to the report's detail page. The design emphasizes
 * a clear visual hierarchy and utilizes interactive states for a modern feel.
 */
export function ReportCompactCard({ report, className, style }: ReportCompactCardProps) {
  const reportObject = report.toObject();
  const description = reportObject.data?.description;

  return (
    <Link
      href={`/reports/${reportObject.id}`}
      className={classNames(styles.reportCompactCard, className)}
    >
      <Card interactive variant="elevated" className={styles.card} style={style}>
        <Heading level={5} visualLevel={6} className={styles.title}>
          {reportObject.name}
        </Heading>
        {description ? (
          <Paragraph className={styles.description}>{description}</Paragraph>
        ) : null}
      </Card>
    </Link>
  );
}
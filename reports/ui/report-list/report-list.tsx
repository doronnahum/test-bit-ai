import React from 'react';
import classNames from 'classnames';
import { Card } from '@doronnahum/design.content.card';
import { Link } from '@doronnahum/design.navigation.link';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import { Heading } from '@doronnahum/design.typography.heading';
import { useReports, type ListReportsOptions, type UseReportsOptions } from '@doronnahum/reports.hooks.use-reports';
import styles from './report-list.module.scss';

export type ReportListProps = {
  /**
   * Options for filtering and paginating the list of reports.
   */
  query?: ListReportsOptions;
  /**
   * Options for the hook, for example, for providing mock data.
   */
  hookOptions?: UseReportsOptions;
  /**
   * Additional CSS class for custom styling.
   */
  className?: string;
  /**
   * A title to display above the report list.
   */
  title?: string;
};

/**
 * A component to display a list of reports in a responsive grid.
 * Each report is presented as an interactive card linking to its detail page.
 */
export function ReportList({ query, hookOptions, className, title }: ReportListProps) {
  const { reports, loading, error } = useReports(query, hookOptions);

  const renderContent = () => {
    if (loading) {
      return (
        <div className={styles.feedbackContainer}>
          <Paragraph>Loading reports...</Paragraph>
        </div>
      );
    }

    if (error) {
      return (
        <div className={styles.feedbackContainer}>
          <Paragraph>Error loading reports: {error.message}</Paragraph>
        </div>
      );
    }

    if (!reports || reports.length === 0) {
      return (
        <div className={styles.feedbackContainer}>
          <Paragraph>No reports found.</Paragraph>
        </div>
      );
    }

    return (
      <div className={styles.grid}>
        {reports.map((report) => {
          const createdDate = new Date(report.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          });

          return (
            <Link key={report.id} href={`/reports/${report.id}`} className={styles.reportLink}>
              <Card
                interactive
                className={styles.reportCard}
                title={report.name}
                footer={
                  <div className={styles.footerContent}>
                    <Paragraph element="span" className={styles.date}>
                      {`Created: ${createdDate}`}
                    </Paragraph>
                  </div>
                }
              >
                {report.description && (
                  <Paragraph className={styles.description}>
                    {report.description}
                  </Paragraph>
                )}
              </Card>
            </Link>
          );
        })}
      </div>
    );
  };

  return (
    <section className={classNames(styles.reportList, className)}>
      {title && <Heading level={2} className={styles.listTitle}>{title}</Heading>}
      {renderContent()}
    </section>
  );
}
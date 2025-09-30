import React from 'react';
import { useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import { PageLayout } from '@doronnahum/design.layouts.page-layout';
import { Heading } from '@doronnahum/design.typography.heading';
import { ReportList } from '@doronnahum/reports.ui.report-list';
import styles from './reports-page.module.scss';

export type ReportsPageProps = {
  /**
   * An optional CSS class name to apply to the page container.
   */
  className?: string;

  /**
   * An optional style object to apply to the page container.
   */
  style?: React.CSSProperties;

  /**
   * Options for the `useReports` hook, useful for providing mock data in compositions.
   */
  hookOptions?: any;
};

/**
 * A page component that displays a list of generated reports.
 * It provides functionality to view existing reports and initiate the creation of new ones.
 * The page uses the ReportList component to fetch and render the reports.
 * @param {ReportsPageProps} props The props for the component.
 * @returns {React.JSX.Element} The rendered reports page.
 */
export function ReportsPage({ className, style, hookOptions }: ReportsPageProps) {
  const navigate = useNavigate();

  const handleCreateReport = () => {
    // The process of creating a report starts from creating an estimate.
    navigate('/estimates/new');
  };

  return (
    <PageLayout
      title="Reports"
      description="Manage and review all your generated project reports, including cost estimates, specifications, and explanatory documents."
      className={classNames(styles.reportsPage, className)}
      // Removed style={style} as PageLayoutProps does not support it directly
    >
      <header className={styles.pageHeader}>
        <Heading level={1} visualLevel={2}>
          Project Reports
        </Heading>
        <div className={styles.actionsContainer}>
          <Button onClick={handleCreateReport} appearance="primary">
            Create New Report
          </Button>
        </div>
      </header>

      <main className={styles.mainContent}>
        <ReportList hookOptions={hookOptions} />
      </main>
    </PageLayout>
  );
}
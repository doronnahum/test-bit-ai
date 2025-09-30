import React from 'react';
import classNames from 'classnames';
import { PanelCard } from '@doronnahum/builder-platform.ui.panel-card';
import { Link } from '@doronnahum/design.navigation.link';
import { useReports, type UseReportsOptions } from '@doronnahum/reports.hooks.use-reports';
import { ReportCompactCard } from '@doronnahum/reports.ui.report-compact-card';

import styles from './reports-dashboard-panel.module.scss';

const ReportIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="20" x2="12" y2="10" />
    <line x1="18" y1="20" x2="18" y2="4" />
    <line x1="6" y1="20" x2="6" y2="16" />
  </svg>
);

export type ReportsDashboardPanelProps = {
  /**
   * A CSS class name to apply to the root element.
   */
  className?: string;

  /**
   * Inline styles to apply to the root element.
   */
  style?: React.CSSProperties;

  /**
   * Options for the useReports hook, useful for providing mock data during testing.
   */
  hookOptions?: UseReportsOptions;

  /**
   * The maximum number of recent reports to display.
   */
  limit?: number;
};

/**
 * A dashboard panel that displays a list of the most recent reports.
 * It fetches report data and provides quick links to view them.
 */
export function ReportsDashboardPanel({
  className,
  style,
  hookOptions,
  limit = 5,
}: ReportsDashboardPanelProps) {
  const { reports, loading, error } = useReports({ limit }, hookOptions);

  const renderContent = () => {
    if (loading) {
      return <div className={styles.stateMessage}>Loading reports...</div>;
    }

    if (error) {
      return (
        <div className={styles.stateMessage}>
          Error loading reports. Please try again later.
        </div>
      );
    }

    if (!reports || reports.length === 0) {
      return <div className={styles.stateMessage}>No recent reports found.</div>;
    }

    return (
      <ul className={styles.reportList}>
        {reports.map((report) => (
          <li key={report.id}>
            <ReportCompactCard report={report} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <PanelCard
      className={className}
      style={style}
      icon={<ReportIcon />}
      title="Recent Reports"
      description={
        <div className={styles.contentWrapper}>{renderContent()}</div>
      }
      action={<Link href="/reports">View All Reports</Link>}
    />
  );
}
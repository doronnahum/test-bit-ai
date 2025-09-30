import React from 'react';
import classNames from 'classnames';
import { useListEstimates, UseListEstimatesOptions } from '@doronnahum/estimates.hooks.use-estimates';
import { Estimate, PlainEstimate } from '@doronnahum/estimates.entities.estimate';
import { Link } from '@doronnahum/design.navigation.link';
import { PanelCard } from '@doronnahum/builder-platform.ui.panel-card';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import styles from './estimates-summary-panel.module.scss';

export type EstimatesSummaryPanelProps = {
  /**
   * Optional mock data for estimates, for testing or storybook.
   */
  mockEstimates?: PlainEstimate[]; // Changed to PlainEstimate[]
  /**
   * Additional class name for custom styling.
   */
  className?: string;
  /**
   * Inline styles for the component.
   */
  style?: React.CSSProperties;
};

const CalculatorIcon = () => (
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
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
    <line x1="8" y1="6" x2="16" y2="6"></line>
    <line x1="12" y1="10" x2="12" y2="18"></line>
    <line x1="8" y1="14" x2="16" y2="14"></line>
  </svg>
);

const ErrorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--colors-status-negative)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </svg>
);

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const ActionButton = ({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) => {
    return <button className={styles.actionButton} onClick={onClick}>{children}</button>;
};

const LinkButton = ({ children, href }: { children: React.ReactNode, href: string }) => {
    return <Link href={href} className={styles.linkButton}>{children}</Link>;
};


const EstimatesSummaryPanelSkeleton = ({ className, style }: { className?: string, style?: React.CSSProperties }) => (
    <div className={classNames(styles.estimatesSummaryPanel, styles.skeleton, className)} style={style}>
        <div className={styles.header}>
            <div className={styles.skeletonText} style={{ width: '60%', height: '28px' }} />
            <div className={styles.skeletonText} style={{ width: '20%', height: '20px' }} />
        </div>
        <div className={styles.metrics}>
            <div className={styles.skeletonMetric} />
            <div className={styles.skeletonMetric} />
        </div>
        <div className={styles.recentSection}>
            <div className={styles.skeletonText} style={{ width: '40%', height: '24px' }} />
            <ul className={styles.recentList}>
                <li className={styles.skeletonItem} />
                <li className={styles.skeletonItem} />
                <li className={styles.skeletonItem} />
            </ul>
        </div>
    </div>
);

/**
 * A dashboard panel component to display a summary of the estimates.
 * It fetches estimates data and displays key metrics and a list of recent estimates.
 */
export function EstimatesSummaryPanel({ mockEstimates, className, style }: EstimatesSummaryPanelProps) {
  const hookOptions: UseListEstimatesOptions = {};
  if (mockEstimates) {
    hookOptions.mockData = mockEstimates;
  }

  const { estimates, loading, error, refetch } = useListEstimates(undefined, hookOptions);

  if (loading) {
    return <EstimatesSummaryPanelSkeleton className={className} style={style} />;
  }

  if (error) {
    return (
      <div className={classNames(styles.estimatesSummaryPanel, styles.stateContainer, className)} style={style}>
        <ErrorIcon />
        <Paragraph className={styles.stateTitle}>Failed to load estimates</Paragraph>
        <Paragraph className={styles.stateDescription}>There was an issue fetching your estimates data. Please try again.</Paragraph>
        <ActionButton onClick={() => refetch()}>Try Again</ActionButton>
      </div>
    );
  }

  if (!estimates || estimates.length === 0) {
    return (
      <div className={classNames(styles.estimatesSummaryPanel, styles.emptyState, className)} style={style}>
          <PanelCard
            icon={<CalculatorIcon />}
            title="Create Your First Estimate"
            description="Start planning your project costs with our intuitive estimate builder to see your summary here."
            action={<LinkButton href="/estimates/new">Create New Estimate</LinkButton>}
          />
      </div>
    );
  }

  const totalEstimates = estimates.length;
  const totalCostSum = estimates.reduce((sum, est) => sum + est.totalCost, 0);
  const averageCost = totalEstimates > 0 ? totalCostSum / totalEstimates : 0;
  const recentEstimates = estimates.slice(0, 3);

  return (
    <div className={classNames(styles.estimatesSummaryPanel, className)} style={style}>
      <div className={styles.header}>
        <h3 className={styles.title}>Estimates Summary</h3>
        <Link href="/estimates">View All</Link>
      </div>

      <div className={styles.metrics}>
        <div className={styles.metricItem}>
          <span className={styles.metricValue}>{totalEstimates}</span>
          <Paragraph className={styles.metricLabel}>Total Estimates</Paragraph>
        </div>
        <div className={styles.metricItem}>
          <span className={styles.metricValue}>{formatCurrency(averageCost)}</span>
          <Paragraph className={styles.metricLabel}>Average Cost</Paragraph>
        </div>
      </div>
      
      <div className={styles.recentSection}>
        <h4 className={styles.recentTitle}>Recent Estimates</h4>
        <ul className={styles.recentList}>
          {recentEstimates.map((estimate) => (
            <li key={estimate.id}>
              <Link href={`/estimates/${estimate.id}`} className={styles.recentItemLink}>
                <span className={styles.itemName}>{estimate.name}</span>
                <span className={styles.itemCost}>{formatCurrency(estimate.totalCost)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
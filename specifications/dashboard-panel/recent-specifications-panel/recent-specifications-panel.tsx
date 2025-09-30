import React, { type ReactNode, type CSSProperties } from 'react';
import classNames from 'classnames';
import { PanelCard } from '@doronnahum/builder-platform.ui.panel-card';
import { useListSpecificationItems, type SpecificationItem } from '@doronnahum/specifications.hooks.use-specifications';
import { Link } from '@doronnahum/design.navigation.link';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import styles from './recent-specifications-panel.module.scss';

const RecentIcon = () => (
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
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

export type RecentSpecificationsPanelProps = {
  /**
   * Additional class name for custom styling.
   */
  className?: string;
  /**
   * Inline styles for the root element.
   */
  style?: CSSProperties;
  /**
   * The icon to display in the panel header.
   */
  icon?: ReactNode;
  /**
   * The title of the panel.
   * @default 'Recent Specifications'
   */
  title?: string;
  /**
   * The maximum number of specifications to display.
   * @default 5
   */
  limit?: number;
  /**
   * Optional mock data for development and testing, passed to the data-fetching hook.
   */
  mockData?: SpecificationItem[];
};

/**
 * A dashboard panel that displays a list of the most recently updated specifications.
 */
export function RecentSpecificationsPanel({
  className,
  style,
  icon = <RecentIcon />,
  title = 'Recent Specifications',
  limit = 5,
  mockData,
}: RecentSpecificationsPanelProps) {
  const {
    specificationItems,
    loading,
    error,
  } = useListSpecificationItems({
    limit,
    mockData,
  });

  const renderContent = () => {
    if (loading) {
      return <Paragraph className={styles.loading}>Loading recent specifications...</Paragraph>;
    }

    if (error) {
      return <Paragraph className={styles.error}>Could not load specifications.</Paragraph>;
    }

    if (!specificationItems || specificationItems.length === 0) {
      return <Paragraph className={styles.empty}>No specifications found. Start by creating one.</Paragraph>;
    }

    // Sort items by `updatedAt` to ensure the most recent ones are shown, as the hook doesn't guarantee order.
    const sortedItems = [...specificationItems].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

    return (
      <ul className={styles.specList}>
        {sortedItems.map((item) => (
          <li key={item.id} className={styles.specItem}>
            <Link href={`/specifications/${item.id}`} className={styles.specLink}>
              {item.name}
            </Link>
            <span className={styles.updatedAt}>
              {new Date(item.updatedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <PanelCard
      className={classNames(styles.recentSpecificationsPanel, className)}
      style={style}
      icon={icon}
      title={title}
      description={<div className={styles.panelContent}>{renderContent()}</div>}
      action={<Link href="/specifications">View All</Link>}
    />
  );
}
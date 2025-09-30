import React from 'react';
import { useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import { Heading } from '@doronnahum/design.typography.heading';
import { PageLayout } from '@doronnahum/design.layouts.page-layout';
import { useListEstimates } from '@doronnahum/estimates.hooks.use-estimates';
import { EstimateList } from '@doronnahum/estimates.ui.estimate-list';
import type { Estimate, PlainEstimate } from '@doronnahum/estimates.entities.estimate';

import styles from './estimates-page.module.scss';

export type EstimatesPageProps = {
  /**
   * An optional class name to apply to the component.
   */
  className?: string;

  /**
   * Mock data for estimates, to be used in testing or compositions.
   */
  mockEstimates?: PlainEstimate[];
};

/**
 * A page component that displays a list of estimates.
 * It allows users to view their existing estimates and navigate to create a new one.
 */
export function EstimatesPage({ className, mockEstimates }: EstimatesPageProps) {
  const { estimates, loading, error } = useListEstimates(undefined, {
    mockData: mockEstimates,
  });
  const navigate = useNavigate();

  const handleCreateNew = () => {
    navigate('/estimates/new');
  };

  const renderContent = () => {
    if (loading) {
      return <div className={styles.loadingState}>Loading estimates...</div>;
    }

    if (error) {
      return <div className={styles.errorState}>Error loading estimates. Please try again later.</div>;
    }

    if (!estimates || estimates.length === 0) {
      return (
        <div className={styles.emptyState}>
          <Heading level={3} visualLevel={2}>No Estimates Yet</Heading>
          <p>You haven&apos;t created any estimates. Start planning your project now to get a clear cost breakdown.</p>
          <Button onClick={handleCreateNew} appearance="primary">
            Create First Estimate
          </Button>
        </div>
      );
    }

    return <EstimateList estimates={estimates as Estimate[]} />;
  };

  return (
    <PageLayout
      title="My Estimates"
      description="View and manage all your project cost estimates."
      className={classNames(styles.estimatesPage, className)}
    >
      <header className={styles.header}>
        <Heading level={1}>My Estimates</Heading>
        <Button onClick={handleCreateNew} appearance="primary">
          Create New Estimate
        </Button>
      </header>
      <main className={styles.content}>
        {renderContent()}
      </main>
    </PageLayout>
  );
}
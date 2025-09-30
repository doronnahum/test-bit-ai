import React from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { Button } from '@doronnahum/design.actions.button';
import { Heading } from '@doronnahum/design.typography.heading';
import { PageLayout } from '@doronnahum/design.layouts.page-layout';
import { Specification } from '@doronnahum/specifications.entities.specification';
import { useListSpecificationItems, type SpecificationItem } from '@doronnahum/specifications.hooks.use-specifications';
import { PlusIcon } from '@doronnahum/specifications.icons.plus-icon';
import { SpecificationList } from '@doronnahum/specifications.ui.specification-list';

import styles from './specifications-page.module.scss';

export type SpecificationsPageProps = {
  /**
   * Optional mock data for specification items, useful for testing or Storybook presentations.
   */
  mockData?: SpecificationItem[];
  /**
   * An optional CSS class name to apply to the component's root element.
   */
  className?: string;
};

/**
 * A page component that displays a list of specifications.
 * It fetches data using the `useListSpecificationItems` hook and provides an action to create new specifications.
 */
export function SpecificationsPage({ mockData, className }: SpecificationsPageProps) {
  const navigate = useNavigate();
  const { specificationItems, loading, error } = useListSpecificationItems({ mockData });

  const handleCreateNew = () => {
    navigate('/estimates/new');
  };

  const specifications = React.useMemo(() => {
    if (!specificationItems) {
      return [];
    }
    return specificationItems.map(item => Specification.from({
      id: item.id,
      name: item.name,
      description: item.description,
      items: [], // The SpecificationList primarily uses the Specification's name and description.
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));
  }, [specificationItems]);

  const renderContent = () => {
    if (loading) {
      return <div className={styles.centeredMessage}>Loading Specifications...</div>;
    }

    if (error) {
      return <div className={styles.centeredMessage}>Failed to load specifications. Please try again later.</div>;
    }

    if (specifications.length === 0) {
      return <div className={styles.centeredMessage}>No specifications found. Start by creating a new one.</div>;
    }

    return <SpecificationList specifications={specifications} />;
  };

  return (
    <PageLayout
      title="Specifications"
      description="Manage and review all your project specifications."
      className={classNames(styles.specificationsPage, className)}
    >
      <header className={styles.header}>
        <Heading level={1}>My Specifications</Heading>
        <Button appearance="primary" onClick={handleCreateNew}>
          <div className={styles.createButton}>
            <PlusIcon />
            <span>Create New</span>
          </div>
        </Button>
      </header>
      <main className={styles.content}>
        {renderContent()}
      </main>
    </PageLayout>
  );
}
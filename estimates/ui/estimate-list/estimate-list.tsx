import React from 'react';
import classNames from 'classnames';
import { Card } from '@doronnahum/design.content.card';
import { Link } from '@doronnahum/design.navigation.link';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import type { Estimate } from '@doronnahum/estimates.entities.estimate';

import styles from './estimate-list.module.scss';

export type EstimateListProps = {
  /**
   * An array of estimate objects to display in the list.
   */
  estimates: Estimate[];
  /**
   * An optional class name to apply to the root element.
   */
  className?: string;
};

/**
 * A component that displays a list of estimates in a responsive grid.
 * Each estimate is presented as an interactive card linking to its details page.
 * @param {EstimateListProps} props The component props.
 * @returns {React.JSX.Element} The rendered component.
 */
export function EstimateList({ estimates, className }: EstimateListProps) {
  /**
   * Formats a Date object into a readable string in Hebrew.
   * @param date The date to format.
   * @returns A formatted date string (e.g., "1 בינואר 2024").
   */
  const formatDate = (date: Date) => {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
      return '';
    }
    return date.toLocaleDateString('he-IL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={classNames(styles.estimateList, className)}>
      {estimates.map((estimate) => (
        <Link
          key={estimate.id}
          href={`/estimates/${estimate.id}`}
          className={styles.cardLink}
        >
          <Card
            interactive
            title={estimate.name}
            footer={
              <div className={styles.footerContent}>
                <span className={styles.date}>
                  נוצר ב: {formatDate(new Date(estimate.createdAt))}
                </span>
              </div>
            }
          >
            <Paragraph className={styles.description}>
              {estimate.description}
            </Paragraph>
          </Card>
        </Link>
      ))}
    </div>
  );
}
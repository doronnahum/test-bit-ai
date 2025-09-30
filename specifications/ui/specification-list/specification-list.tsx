import type { CSSProperties } from 'react';
import classNames from 'classnames';
import { Card } from '@doronnahum/design.content.card';
import { Flex } from '@doronnahum/design.layouts.flex';
import { Link } from '@doronnahum/design.navigation.link';
import { Heading } from '@doronnahum/design.typography.heading';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import type { Specification } from '@doronnahum/specifications.entities.specification';
import styles from './specification-list.module.scss';

export type SpecificationListProps = {
  /**
   * An array of specifications to be displayed in the list.
   */
  specifications: Specification[];
  /**
   * An optional CSS class name to apply to the root component.
   */
  className?: string;
  /**
   * An optional style object to apply to the root component.
   */
  style?: CSSProperties;
};

/**
 * Renders a visually appealing list of specifications. Each specification is presented
 * in an interactive card, displaying its name and a brief description, and linking to its
 * dedicated detail page. The component is designed to be clean, modern, and responsive.
 * @param {SpecificationListProps} props The props for the component.
 * @returns {React.JSX.Element} A list of specification cards.
 */
export function SpecificationList({
  specifications,
  className,
  style,
}: SpecificationListProps): React.JSX.Element {
  return (
    <Flex
      component="ul"
      flexDirection="column"
      gap="var(--spacing-large)"
      className={classNames(styles.specificationList, className)}
      style={style}
    >
      {specifications.map((specification) => (
        <li key={specification.id}>
          <Link
            href={`/specifications/${specification.id}`}
            className={styles.linkItem}
          >
            <Card interactive className={styles.specificationCard}>
              <Heading level={3} visualLevel={4} className={styles.title}>
                {specification.name}
              </Heading>
              <Paragraph className={styles.description}>
                {specification.description}
              </Paragraph>
            </Card>
          </Link>
        </li>
      ))}
    </Flex>
  );
}
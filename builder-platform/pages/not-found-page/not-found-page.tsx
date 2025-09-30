import type React from 'react';
import classNames from 'classnames';
import { Heading } from '@doronnahum/design.typography.heading';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import { Image } from '@doronnahum/design.content.image';
import { Link } from '@doronnahum/design.navigation.link';
import styles from './not-found-page.module.scss';

export type NotFoundPageProps = {
  /**
   * Optional class name for custom styling.
   */
  className?: string;

  /**
   * Optional inline styles.
   */
  style?: React.CSSProperties;

  /**
   * The main title text for the 404 page.
   */
  title?: string;

  /**
   * The descriptive message to guide the user.
   */
  message?: string;

  /**
   * The text for the link that navigates back to the homepage.
   */
  homeLinkText?: string;

  /**
   * The URL for the homepage link.
   */
  homeLinkHref?: string;

  /**
   * The URL for the image to display on the page.
   */
  imageUrl?: string;
};

/**
 * A modern and visually appealing "Not Found" page for the Builder platform.
 * It provides a clear message and a path for the user to return to the main application.
 * @param {NotFoundPageProps} props The component props.
 * @returns {React.JSX.Element} The rendered component.
 */
export function NotFoundPage({
  className,
  style,
  title = `404 - הדף לא נמצא`,
  message = `מצטערים, נראה שהגעתם לאתר בנייה נטוש. בואו נחזיר אתכם למסלול הנכון.`,
  homeLinkText = `חזרה לדף הבית`,
  homeLinkHref = `/`,
  imageUrl = `https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600`,
}: NotFoundPageProps): React.JSX.Element {
  return (
    <div className={classNames(styles.notFoundPage, className)} style={style}>
      <div className={styles.imageContainer}>
        <Image src={imageUrl} alt="Construction site plans" />
      </div>
      <Heading level={1} visualLevel={2} className={styles.heading}>
        {title}
      </Heading>
      <Paragraph className={styles.paragraph}>{message}</Paragraph>
      <Link href={homeLinkHref} className={styles.homeLink}>
        {homeLinkText}
      </Link>
    </div>
  );
}
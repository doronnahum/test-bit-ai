import React, { type ReactNode } from 'react';
import { Helmet } from 'react-helmet';
import classNames from 'classnames';
import { Tabs, type TabItem } from '@doronnahum/design.navigation.tabs';
import styles from './page-layout.module.scss';

export type PageLayoutProps = {
  /**
   * The main content to be rendered within the layout.
   */
  children: ReactNode;

  /**
   * The title of the page, used for the browser tab and SEO.
   */
  title: string;

  /**
   * The meta description of the page for SEO purposes.
   */
  description?: string;

  /**
   * An array of tab items for inner-page navigation. If provided, a Tabs component will be rendered.
   */
  tabs?: TabItem[];

  /**
   * Optional className to apply to the root layout container.
   */
  className?: string;

  /**
   * Optional className to apply to the navigation container.
   */
  navClassName?: string;

  /**
   * Optional className to apply to the main content area.
   */
  contentClassName?: string;
};

/**
 * A responsive page layout component with a content area and optional inner navigation.
 * It uses react-helmet to manage page-specific head tags like title and meta description.
 */
export function PageLayout({
  children,
  title,
  description,
  tabs,
  className,
  navClassName,
  contentClassName,
}: PageLayoutProps) {
  return (
    <div className={classNames(styles.pageLayout, className)}>
      <Helmet>
        <title>{title}</title>
        {description && <meta name="description" content={description} />}
      </Helmet>

      {tabs && tabs.length > 0 ? (
        <nav className={classNames(styles.navigation, navClassName)}>
          <Tabs tabs={tabs} />
        </nav>
      ) : null}

      <main className={classNames(styles.content, contentClassName)}>
        {children}
      </main>
    </div>
  );
}
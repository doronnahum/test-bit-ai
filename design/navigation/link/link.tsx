import React, { type ReactNode, type MouseEvent, useMemo } from 'react';
import { Link as RouterLink, useLocation, useNavigate, useParams } from 'react-router-dom';
import classNames from 'classnames';
import styles from './link.module.scss';

export { useLocation, useNavigate, useParams };

/**
 * A custom hook to get URL search parameters as a URLSearchParams object.
 * @returns {URLSearchParams} The URLSearchParams object derived from the current location's search string.
 */
export const useSearchQuery = () => {
  const { search } = useLocation();
  // useMemo is used to prevent re-creating the URLSearchParams object on every render unless the search string changes.
  return useMemo(() => new URLSearchParams(search), [search]);
};

export type LinkProps = {
  /**
   * The URL to navigate to. Can be an internal path or an external URL.
   */
  href: string;

  /**
   * Content to be rendered inside the link.
   */
  children?: ReactNode;

  /**
   * If true, the link will be treated as an external URL, rendering a standard `<a>` tag.
   * @default false
   */
  external?: boolean;

  /**
   * The target attribute for the link. Only applicable for external links.
   * Defaults to '_blank' if 'external' is true.
   */
  target?: string;

  /**
   * The rel attribute for the link. Only applicable for external links.
   * Defaults to 'noopener noreferrer' if 'external' is true.
   */
  rel?: string;

  /**
   * A callback function to execute on click.
   */
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;

  /**
   * Additional CSS classes to apply to the link.
   */
  className?: string;
};

/**
 * A versatile link component that supports both internal navigation via React Router
 * and external URLs. It provides a consistent styling and behavior for all links
 * across the application.
 */
export function Link({
  href,
  children,
  external = false,
  target,
  rel,
  onClick,
  className,
}: LinkProps) {
  const linkClasses = classNames(styles.link, className);

  if (external) {
    return (
      <a
        href={href}
        target={target || '_blank'}
        rel={rel || 'noopener noreferrer'}
        onClick={onClick}
        className={linkClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <RouterLink to={href} onClick={onClick} className={linkClasses}>
      {children}
    </RouterLink>
  );
}
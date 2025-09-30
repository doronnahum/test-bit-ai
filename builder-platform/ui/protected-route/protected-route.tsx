import React, { type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@doronnahum/builder-platform.hooks.use-auth';
import { Spinner } from '@doronnahum/design.loaders.spinner';
import classNames from 'classnames';
import styles from './protected-route.module.scss';

export type ProtectedRouteProps = {
  /**
   * The child components or route element to render if authorized.
   */
  children: ReactNode;
  /**
   * The path to redirect to if the user is not authenticated or authorized.
   * @default "/"
   */
  redirectTo?: string;
  /**
   * An optional array of user roles that are permitted to access this route.
   * If omitted, any authenticated user will be granted access.
   */
  allowedRoles?: string[];
  /**
   * Custom class name for the loading container.
   */
  className?: string;
};

/**
 * A component to wrap routes that require authentication and, optionally, specific user roles.
 * It uses the `useAuth` hook to determine the user's authentication status.
 * If the user is not authenticated or lacks the required roles, it redirects them.
 * While checking authentication, a loading spinner is displayed.
 */
export function ProtectedRoute({
  children,
  redirectTo = '/',
  allowedRoles,
  className,
}: ProtectedRouteProps): React.JSX.Element {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className={classNames(styles.loadingContainer, className)}>
        <Spinner />
        <span className={styles.visuallyHidden}>Loading page...</span>
      </div>
    );
  }

  const isAuthorized =
    !!user &&
    (!allowedRoles ||
      allowedRoles.length === 0 ||
      user.roles?.some((role) => allowedRoles.includes(role)));

  if (!isAuthorized) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
}
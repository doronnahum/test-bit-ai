import { Button } from '@doronnahum/design.actions.button';
import { Flex } from '@doronnahum/design.layouts.flex';
import { TextInput } from '@doronnahum/design.inputs.text-input';
import { Heading } from '@doronnahum/design.typography.heading';
import { useAuth } from '@doronnahum/builder-platform.hooks.use-auth';
import classNames from 'classnames';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './login.module.scss';

export type LoginProps = {
  /**
   * A class name to apply to the root element.
   */
  className?: string;
  /**
   * Inline styles to apply to the root element.
   */
  style?: React.CSSProperties;
};

/**
 * A login page for the Builder platform.
 * It provides a form for users to authenticate and redirects them upon successful login.
 * If a user is already authenticated, they are redirected to the homepage.
 * @param {LoginProps} props - The properties for the Login component.
 * @returns {React.JSX.Element | null} The rendered login page or null if redirecting.
 */
export function Login({ className, style }: LoginProps) {
  const { user, login, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || !password) {
      setError('Both email and password are required.');
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      await login({ email, password });
      // Successful login will trigger the useEffect to navigate.
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Invalid credentials. Please try again.';
      setError(errorMessage);
      setIsSubmitting(false);
    }
  };

  if (authLoading || user) {
    // Render nothing while checking auth status or during redirection.
    return null;
  }

  return (
    <Flex
      justifyContent="center"
      alignItems="center"
      className={classNames(styles.loginPage, className)}
      style={style}
    >
      <Flex
        flexDirection="column"
        className={styles.loginFormContainer}
      >
        <Heading level={2} className={styles.title}>
          Login to Builder
        </Heading>
        <form onSubmit={handleSubmit} className={styles.form}>
          {error ? <div className={styles.error}>{error}</div> : null}
          <TextInput
            id="email"
            name="email"
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextInput
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            appearance="primary"
            disabled={isSubmitting}
            className={styles.submitButton}
          >
            {isSubmitting ? 'Logging In...' : 'Login'}
          </Button>
        </form>
      </Flex>
    </Flex>
  );
}
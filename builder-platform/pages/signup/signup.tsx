import React, { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { useAuth } from '@doronnahum/builder-platform.hooks.use-auth';
import { Button } from '@doronnahum/design.actions.button';
import { Flex } from '@doronnahum/design.layouts.flex';
import { TextInput } from '@doronnahum/design.inputs.text-input';
import { Heading } from '@doronnahum/design.typography.heading';
import styles from './signup.module.scss';

export type SignupProps = {
  /**
   * A custom class name to be applied to the root element.
   */
  className?: string;

  /**
   * Custom inline styles to be applied to the root element.
   */
  style?: React.CSSProperties;
};

export function Signup({ className, style }: SignupProps) {
  const navigate = useNavigate();
  const { signup, user, loading: authLoading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Redirect if user is already authenticated and auth check is complete
    if (!authLoading && user) {
      navigate('/');
    }
  }, [user, authLoading, navigate]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signup({ name, email, password });
      // The useAuth hook will update the user state, which triggers the useEffect
      // to redirect the user to the homepage.
    } catch (e: unknown) {
      const err = e instanceof Error ? e.message : 'An unexpected error occurred. Please try again.';
      setError(err);
      setIsSubmitting(false);
    }
  };

  // Prevent a flash of the signup form before redirecting an authenticated user
  if (authLoading || (!authLoading && user)) {
    return null; 
  }

  return (
    <div
      className={classNames(styles.signupPage, className)}
      style={style}
    >
      <Flex
        flexDirection="column"
        className={styles.formContainer}
      >
        <Heading level={1} visualLevel={2} className={styles.title}>
          Create Your Account
        </Heading>
        <p className={styles.subtitle}>
          Start planning your next project with confidence.
        </p>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <Flex flexDirection="column" gap="var(--spacing-large)" className={styles.inputGroup}>
            <TextInput
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              name="name"
              type="text"
            />
            <TextInput
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              name="email"
              type="email"
            />
            <TextInput
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              name="password"
              type="password"
            />
          </Flex>

          {error ? <p className={styles.errorMessage}>{error}</p> : null}

          <Button
            type="submit"
            appearance="primary"
            disabled={isSubmitting}
            className={styles.submitButton}
          >
            {isSubmitting ? 'Creating Account...' : 'Sign Up'}
          </Button>
        </form>
      </Flex>
    </div>
  );
}
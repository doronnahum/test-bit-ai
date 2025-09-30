import type { CSSProperties } from 'react';
import classNames from 'classnames';
import styles from './spinner.module.scss';

export type SpinnerProps = {
  /**
   * A custom class name to be applied to the spinner container.
   */
  className?: string;

  /**
   * Inline CSS styles to be applied to the spinner container.
   */
  style?: CSSProperties;
};

/**
 * A visually appealing and subtle spinner component for indicating loading states.
 * It uses a simple border animation for a clean and modern look.
 * @param {SpinnerProps} props - The properties for the Spinner component.
 * @returns {React.JSX.Element} A div element representing the spinner.
 */
export function Spinner({ className, style }: SpinnerProps): React.JSX.Element {
  return (
    <div
      className={classNames(styles.spinner, className)}
      style={style}
      role="status"
    >
      <span className={styles.visuallyHidden}>Loading...</span>
    </div>
  );
}
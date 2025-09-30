import React, { useState } from 'react';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import styles from './code-block.module.scss';

export type CodeBlockProps = {
  /**
   * The code content to be displayed within the block.
   */
  code: string;
  /**
   * The programming language of the code, displayed for context.
   */
  language?: string;
  /**
   * Optional custom class name for the root element.
   */
  className?: string;
  /**
   * Optional custom inline styles for the root element.
   */
  style?: React.CSSProperties;
};

export function CodeBlock({
  code,
  language,
  className,
  style,
}: CodeBlockProps): React.JSX.Element {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code: ', err);
    }
  };

  return (
    <div className={classNames(styles.codeBlock, className)} style={style}>
      <header className={styles.header}>
        {language ? (
          <span className={styles.language}>{language}</span>
        ) : (
          <span />
        )}
        <Button
          appearance="tertiary"
          onClick={handleCopy}
          className={styles.copyButton}
        >
          {isCopied ? 'Copied!' : 'Copy'}
        </Button>
      </header>
      <pre className={styles.pre}>
        <code className={styles.code}>{code}</code>
      </pre>
    </div>
  );
}
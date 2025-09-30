import React from 'react';
import classNames from 'classnames';
import { Link } from '@doronnahum/design.navigation.link';
import { DefaultLogo } from './default-logo.js';
import styles from './logo.module.scss';

export type LogoProps = {
  /**
   * The URL to navigate to when the logo is clicked.
   * @default "/"
   */
  href?: string;

  /**
   * The name of the brand or company.
   * @default "Acme"
   */
  name?: string;

  /**
   * An optional slogan to display below the name.
   */
  slogan?: string;

  /**
   * Source for the logo. Can be a URL string for an image or a ReactNode for a custom SVG component.
   * If not provided, a default logo will be used.
   */
  src?: React.ReactNode | string;

  /**
   * The size of the logo image or SVG in pixels.
   * @default 32
   */
  logoSize?: number;

  /**
   * If true, displays only the logo without the name and slogan.
   * @default false
   */
  minimal?: boolean;

  /**
   * Additional class name for the root element.
   */
  className?: string;

  /**
   * Custom styles for the root element.
   */
  style?: React.CSSProperties;
};

/**
 * A versatile and brand-conscious logo component tailored for Acme.
 * It can adapt to diverse presentation needs, supporting different logos, sizes, and a minimal mode.
 */
export function Logo({
  href = '/',
  name = 'Acme',
  slogan,
  src,
  logoSize = 32,
  minimal = false,
  className,
  style,
}: LogoProps) {
  const logoContent = React.useMemo(() => {
    const sizeProps = { width: logoSize, height: logoSize };
    if (typeof src === 'string') {
      return (
        <img
          src={src}
          alt={`${name} Logo`}
          {...sizeProps}
          className={styles.logoImage}
        />
      );
    }
    if (React.isValidElement(src)) {
      return React.cloneElement(src as React.ReactElement, sizeProps);
    }
    return <DefaultLogo {...sizeProps} />;
  }, [src, logoSize, name]);

  return (
    <Link
      href={href}
      className={classNames(styles.logo, { [styles.minimal]: minimal }, className)}
      // The `Link` component from `@doronnahum/design.navigation.link` does not accept a `style` prop directly.
      // If custom inline styles are needed for the root element, a wrapper div might be required,
      // or the styles should be applied via CSS classes.
      // For now, removing the unsupported `style` prop to resolve the type error.
      // style={style} // Removed this line
    >
      <div className={styles.logoContainer} style={style}>{logoContent}</div>
      {minimal ? null : (
        <div className={styles.textContainer}>
          <span className={styles.name}>{name}</span>
          {slogan && <span className={styles.slogan}>{slogan}</span>}
        </div>
      )}
    </Link>
  );
}
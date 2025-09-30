import React from 'react';
import classNames from 'classnames';
import styles from './image.module.scss';

export type ImageProps = {
  /**
   * The source URL of the image.
   */
  src: string;

  /**
   * The alternative text for the image, for accessibility.
   */
  alt: string;

  /**
   * The native width of the image.
   */
  width?: number | string;

  /**
   * The native height of the image.
   */
  height?: number | string;

  /**
   * Additional class name(s) for custom styling.
   */
  className?: string;
};

/**
 * A responsive and visually appealing image component.
 * It includes a subtle shadow and a hover effect for a modern look.
 */
export function Image({ src, alt, width, height, className }: ImageProps): React.JSX.Element {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={classNames(styles.image, className)}
      loading="lazy"
    />
  );
}
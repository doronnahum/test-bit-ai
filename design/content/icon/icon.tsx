import type { SVGAttributes, ReactNode } from 'react';
import classNames from 'classnames';
import styles from './icon.module.scss';

export type IconProps = {
  /**
   * The content of the SVG, usually path elements.
   */
  children?: ReactNode;

  /**
   * The size of the icon in pixels. Controls both width and height.
   * @default 24
   */
  size?: number | string;

  /**
   * Additional class name to apply to the SVG element.
   */
  className?: string;

} & SVGAttributes<SVGSVGElement>;

/**
 * A generic wrapper component for creating consistent icons.
 * It provides default sizing, coloring, and applies base styles.
 * Other icon components can be composed using this as a base.
 * @example
 * <Icon><path d="..." /></Icon>
 */
export function Icon({
  children,
  className,
  size = 24,
  fill = 'currentColor',
  onClick,
  ...rest
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={fill}
      className={classNames(styles.icon, { [styles.clickable]: !!onClick }, className)}
      onClick={onClick}
      {...rest}
    >
      {children}
    </svg>
  );
}
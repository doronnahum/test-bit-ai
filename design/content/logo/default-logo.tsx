import React from 'react';

/**
 * Props for the DefaultLogo component.
 */
export type DefaultLogoProps = {
  /**
   * The width of the SVG.
   */
  width?: number | string;
  /**
   * The height of the SVG.
   */
  height?: number | string;
  /**
   * Optional className for custom styling.
   */
  className?: string;
};

/**
 * A default, brand-agnostic SVG logo used as a fallback.
 * It's a modern, geometric, and abstract representation.
 * @param {DefaultLogoProps} props - The properties for the component.
 */
export function DefaultLogo({
  width = '100%',
  height = '100%',
  className,
}: DefaultLogoProps) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Acme Logo"
    >
      <g clipPath="url(#clip0_8_2)">
        <path
          d="M50 8.33331C52.3012 8.33331 54.5099 9.25533 56.1159 10.8614L89.1386 43.8841C92.4882 47.2337 92.4882 52.7663 89.1386 56.1159L56.1159 89.1386C52.7663 92.4882 47.2337 92.4882 43.8841 89.1386L10.8614 56.1159C7.51178 52.7663 7.51178 47.2337 10.8614 43.8841L43.8841 10.8614C45.4901 9.25533 47.6988 8.33331 50 8.33331Z"
          fill="var(--colors-primary)"
        />
        <path
          opacity="0.7"
          d="M50 8.33331L10.8611 43.8841C7.51152 47.2337 7.51152 52.7663 10.8611 56.1159L43.8838 89.1386C47.2334 92.4882 52.766 92.4882 56.1156 89.1386L89.1383 56.1159V75L50 91.6666L0 50L50 8.33331Z"
          fill="url(#paint0_linear_8_2)"
        />
        <path
          d="M50 33.3333L66.6667 50L50 66.6666L33.3334 50L50 33.3333Z"
          fill="var(--colors-surface-background)"
          stroke="var(--colors-primary)"
          strokeWidth="3"
        />
      </g>
      <defs>
        <linearGradient
          id="paint0_linear_8_2"
          x1="0"
          y1="50"
          x2="50"
          y2="91.6666"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--colors-primary-hover)" stopOpacity="0.5" />
          <stop offset="1" stopColor="var(--colors-primary-active)" stopOpacity="0" />
        </linearGradient>
        <clipPath id="clip0_8_2">
          <rect width="100" height="100" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
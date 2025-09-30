import React from 'react';
import classNames from 'classnames';
import { Icon, type IconProps } from '@doronnahum/design.content.icon';
import styles from './ai-assistant-icon.module.scss';

export type AiAssistantIconProps = IconProps;

/**
 * An icon representing an AI assistant, featuring a stylized sparkle design.
 * This component is built on top of the base Icon component and can be customized with standard icon props.
 * It includes a subtle glow animation to give it a modern, "intelligent" feel.
 * @param {AiAssistantIconProps} props - The props for the component, inherited from the base Icon.
 * @example
 * <AiAssistantIcon size={48} fill="var(--colors-primary)" />
 */
export function AiAssistantIcon({ className, ...rest }: AiAssistantIconProps) {
  return (
    <Icon
      className={classNames(styles.aiAssistantIcon, className)}
      {...rest}
    >
      <path
        d="M12 2.5C11.31 2.5 10.75 3.06 10.75 3.75V6.5H8C7.31 6.5 6.75 7.06 6.75 7.75C6.75 8.44 7.31 9 8 9H10.75V11.75C10.75 12.44 11.31 13 12 13C12.69 13 13.25 12.44 13.25 11.75V9H16C16.69 9 17.25 8.44 17.25 7.75C17.25 7.06 16.69 6.5 16 6.5H13.25V3.75C13.25 3.06 12.69 2.5 12 2.5Z"
        fill="currentColor"
      />
      <path
        d="M6.00004 14.25C5.59004 14.25 5.25004 14.59 5.25004 15V17H3.50004C2.95004 17 2.50004 17.45 2.50004 18C2.50004 18.55 2.95004 19 3.50004 19H5.25004V20.75C5.25004 21.16 5.59004 21.5 6.00004 21.5C6.41004 21.5 6.75004 21.16 6.75004 20.75V19H8.50004C9.05004 19 9.50004 18.55 9.50004 18C9.50004 17.45 9.05004 17 8.50004 17H6.75004V15C6.75004 14.59 6.41004 14.25 6.00004 14.25Z"
        fill="currentColor"
      />
      <path
        d="M18 13.5C17.17 13.5 16.5 14.17 16.5 15V16.5H15C14.17 16.5 13.5 17.17 13.5 18C13.5 18.83 14.17 19.5 15 19.5H16.5V21C16.5 21.83 17.17 22.5 18 22.5C18.83 22.5 19.5 21.83 19.5 21V19.5H21C21.83 19.5 22.5 18.83 22.5 18C22.5 17.17 21.83 16.5 21 16.5H19.5V15C19.5 14.17 18.83 13.5 18 13.5Z"
        fill="currentColor"
      />
    </Icon>
  );
}
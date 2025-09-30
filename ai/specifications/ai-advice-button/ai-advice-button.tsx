import React, { type CSSProperties } from 'react';
import { Button } from '@doronnahum/design.actions.button';
import { AiAssistantIcon } from '@doronnahum/ai.icons.ai-assistant-icon';
import { Tooltip } from '@doronnahum/design.overlays.tooltip';
import classNames from 'classnames';
import styles from './ai-advice-button.module.scss';

export type AiAdviceButtonProps = {
  /**
   * The topic or context for the AI advice, which is passed to the consultant.
   */
  topic: string;

  /**
   * A callback function that is triggered when the button is clicked.
   */
  onClick?: (topic: string) => void;

  /**
   * If true, the button will be displayed in a loading state.
   * @default false
   */
  loading?: boolean;

  /**
   * The text label displayed on the button.
   * @default 'Get AI Advice'
   */
  label?: string;

  /**
   * The informative text to display inside the tooltip on hover.
   * @default 'Get instant advice from our AI consultant about this item.'
   */
  tooltipContent?: string;

  /**
   * An additional class name to apply to the component for custom styling.
   */
  className?: string;

  /**
   * Custom inline styles to be applied to the component.
   */
  style?: CSSProperties;
};

/**
 * A button component that allows users to request advice from an AI consultant on a specific topic.
 * It features an animated icon and a helpful tooltip to enhance user experience.
 */
export function AiAdviceButton({
  topic,
  onClick,
  loading = false,
  label = 'Get AI Advice',
  tooltipContent = 'Get instant advice from our AI consultant about this item.',
  className,
  style,
}: AiAdviceButtonProps): React.JSX.Element {
  const handleButtonClick = () => {
    onClick?.(topic);
  };

  return (
    <Tooltip content={tooltipContent} position="top">
      <Button
        appearance="tertiary"
        onClick={handleButtonClick}
        disabled={loading}
        className={classNames(styles.adviceButton, className)}
        style={style}
      >
        <AiAssistantIcon size={16} className={styles.icon} />
        <span>{label}</span>
      </Button>
    </Tooltip>
  );
}
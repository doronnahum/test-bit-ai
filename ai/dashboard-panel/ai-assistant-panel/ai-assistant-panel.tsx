import type { CSSProperties } from 'react';
import classNames from 'classnames';
import { AiAssistantIcon } from '@doronnahum/ai.icons.ai-assistant-icon';
import { Button } from '@doronnahum/design.actions.button';
import { PanelCard } from '@doronnahum/builder-platform.ui.panel-card';
import styles from './ai-assistant-panel.module.scss';

export type AiAssistantPanelProps = {
  /**
   * Additional class names to apply to the panel card.
   */
  className?: string;
  /**
   * Additional inline styles to apply to the panel card.
   */
  style?: CSSProperties;
};

/**
 * A dashboard panel component to display a summary of the AI assistant
 * and provide a quick link to the AI consultant page.
 * This component is designed to be visually engaging and draw attention to the AI capabilities.
 */
export function AiAssistantPanel({ className, style }: AiAssistantPanelProps) {
  const description =
    'Get expert advice at any stage. The AI consultant provides in-depth information, weighs pros and cons, and clarifies the impact of your decisions.';

  return (
    <PanelCard
      className={classNames(styles.aiAssistantPanel, className)}
      style={style}
      icon={<AiAssistantIcon size={32} />}
      title="AI Consultant"
      description={description}
      action={
        <Button
          href="/ai-assistant"
          appearance="primary"
          style={{ width: '100%' }}
        >
          Consult the AI
        </Button>
      }
    />
  );
}
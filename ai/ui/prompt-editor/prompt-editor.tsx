import React, { useState } from 'react';
import { Button } from '@doronnahum/design.actions.button';
import { TextInput } from '@doronnahum/design.inputs.text-input';
import classNames from 'classnames';
import styles from './prompt-editor.module.scss';

/**
 * Defines the available AI providers.
 */
export type AiProvider = 'gemini' | 'openai';

export type PromptEditorProps = {
  /**
   * Function to be called when the prompt is sent.
   * It receives the prompt text and the selected AI provider.
   */
  onSendPrompt: (prompt: string, provider: AiProvider) => void;
  /**
   * Initial value for the prompt input.
   * @default ""
   */
  initialPrompt?: string;
  /**
   * The initial AI provider selected.
   * @default "gemini"
   */
  initialProvider?: AiProvider;
  /**
   * A boolean to indicate if the editor is in a loading or disabled state.
   * @default false
   */
  disabled?: boolean;
  /**
   * Additional class names to apply to the component root element.
   */
  className?: string;
  /**
   * Custom inline styles to apply to the component root element.
   */
  style?: React.CSSProperties;
};

/**
 * A component for composing and sending prompts to an AI model.
 * It includes a text input, a send button, and options to configure the AI provider.
 * This component is designed to be a sleek and modern interface for user-AI interaction.
 */
export function PromptEditor({
  onSendPrompt,
  initialPrompt = '',
  initialProvider = 'gemini',
  disabled = false,
  className,
  style,
}: PromptEditorProps) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [provider, setProvider] = useState<AiProvider>(initialProvider);

  const handleSend = () => {
    if (prompt.trim() && !disabled) {
      onSendPrompt(prompt, provider);
    }
  };

  return (
    <div
      className={classNames(styles.promptEditor, className)}
      style={style}
    >
      <div className={styles.configBar}>
        <span className={styles.configLabel}>AI Provider:</span>
        <div className={styles.providerSelector}>
          <button
            type="button"
            onClick={() => setProvider('gemini')}
            className={classNames(styles.providerButton, {
              [styles.active]: provider === 'gemini',
            })}
            disabled={disabled}
          >
            Gemini
          </button>
          <button
            type="button"
            onClick={() => setProvider('openai')}
            className={classNames(styles.providerButton, {
              [styles.active]: provider === 'openai',
            })}
            disabled={disabled}
          >
            OpenAI
          </button>
        </div>
      </div>
      <div className={styles.inputWrapper}>
        <TextInput
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          // Removed onKeyDown due to type incompatibility with TextInputProps as defined in the API.
          // The 'send on enter' functionality is no longer available directly via TextInput
          // unless the TextInput component's API is updated to support onKeyDown or a workaround is implemented.
          placeholder="Describe your project, ask for advice, or specify a component..."
          className={styles.textInput}
        />
        <Button
          onClick={handleSend}
          disabled={disabled || !prompt.trim()}
          className={styles.sendButton}
        >
          {disabled ? 'Sending...' : 'Send'}
        </Button>
      </div>
    </div>
  );
}
import React from 'react';
import styles from './text-input.module.scss';

export type TextInputProps = {
  /**
   * The ID of the input element.
   */
  id?: string;
  /**
   * The current value of the input.
   */
  value: string;
  /**
   * Callback function triggered when the input value changes.
   */
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /**
   * The placeholder text to display when the input is empty.
   */
  placeholder?: string;
  /**
   * The type of the input element (e.g., 'text', 'number', 'password').
   * @default 'text'
   */
  type?: string;
  /**
   * The name of the input element, used for form submission.
   */
  name?: string;
  /**
   * Custom CSS class name to apply to the component.
   */
  className?: string;
  /**
   * Custom inline styles to apply to the component.
   */
  style?: React.CSSProperties;
};

/**
 * A modern and customizable text input component with RTL support.
 * It allows users to enter and edit text.
 */
export function TextInput({
  id,
  value,
  onChange,
  placeholder,
  type = 'text',
  name,
  className,
  style,
}: TextInputProps) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`${styles.textInput}${className ? ` ${className}` : ''}`}
      style={style}
      dir="auto"
    />
  );
}
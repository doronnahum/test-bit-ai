import React, { useState, useRef, useEffect } from 'react';
import classNames from 'classnames';
import type { SelectListOptionType } from './select-list-option-type.js';
import { ChevronDownIcon } from './chevron-down-icon.js';
import styles from './select-list.module.scss';

export type SelectListProps = {
  /**
   * An array of option objects to populate the list.
   */
  options?: SelectListOptionType[];
  /**
   * The currently selected value.
   */
  value?: string | null;
  /**
   * Callback function triggered when an option is selected.
   * @param value - The value of the selected option.
   */
  onChange?: (value: string) => void;
  /**
   * Placeholder text to display when no option is selected.
   */
  placeholder?: string;
  /**
   * Custom class name for the component's root element.
   */
  className?: string;
  /**
   * Custom inline styles for the component's root element.
   */
  style?: React.CSSProperties;
};

/**
 * A visually appealing and user-friendly select list component.
 * It is responsive, customizable, and supports RTL layouts.
 */
export function SelectList({
  options = [],
  value = null,
  onChange,
  placeholder = 'Select an option',
  className,
  style,
}: SelectListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (optionValue: string) => {
    if (onChange) {
      onChange(optionValue);
    }
    setIsOpen(false);
  };

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div
      ref={selectRef}
      className={classNames(styles.selectList, className)}
      style={style}
    >
      <button
        type="button"
        className={styles.selectDisplay}
        onClick={handleToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {selectedOption ? (
          <span className={styles.selectedValue}>{selectedOption.label}</span>
        ) : (
          <span className={styles.placeholder}>{placeholder}</span>
        )}
        <ChevronDownIcon
          className={classNames(styles.icon, isOpen && styles.iconOpen)}
        />
      </button>

      {isOpen ? (
        <div className={styles.dropdown}>
          <ul className={styles.optionsList} role="listbox">
            {options.map((option) => (
              <li
                key={option.value}
                className={classNames(
                  styles.option,
                  option.value === value && styles.optionSelected
                )}
                onClick={() => handleSelect(option.value)}
                role="option"
                aria-selected={option.value === value}
              >
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
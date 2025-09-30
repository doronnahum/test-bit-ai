import React, { useState } from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { SelectList } from './select-list.js';
import type { SelectListOptionType } from './select-list-option-type.js';

const finishLevelOptions: SelectListOptionType[] = [
  { value: 'economical', label: 'חסכוני (6,000-8,000 ₪/מ"ר)' },
  { value: 'standard', label: 'תמורה גבוהה לכסף (8,000-11,000 ₪/מ"ר)' },
  { value: 'quality', label: 'איכותי (11,000-15,000 ₪/מ"ר)' },
  { value: 'premium', label: 'יוקרתי / פרימיום (15,000+ ₪/מ"ר)' },
];

export const BasicSelectList = () => {
  const [selectedValue, setSelectedValue] = useState<string | null>(null);

  return (
    <DoronnahumTheme>
      <div style={{ padding: '40px', maxWidth: '400px', margin: '0 auto' }}>
        <h3 style={{ fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-default)' }}>
          בחר רמת גימור
        </h3>
        <SelectList
          options={finishLevelOptions}
          value={selectedValue}
          onChange={setSelectedValue}
          placeholder="בחר רמת גימור..."
        />
        <p style={{ fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-secondary)', marginTop: '20px', minHeight: '20px', direction: 'rtl' }}>
          {selectedValue ? `נבחר: ${finishLevelOptions.find(o => o.value === selectedValue)?.label}` : 'טרם נבחרה רמה.'}
        </p>
      </div>
    </DoronnahumTheme>
  );
};

export const LTRSelectList = () => {
  const [selectedValue, setSelectedValue] = useState<string | null>('standard');
  const ltrOptions: SelectListOptionType[] = [
    { value: 'economical', label: 'Economical ($150-$200/sqft)' },
    { value: 'standard', label: 'Standard ($200-$280/sqft)' },
    { value: 'quality', label: 'Quality ($280-$380/sqft)' },
    { value: 'premium', label: 'Premium ($380+/sqft)' },
  ];

  return (
    <DoronnahumTheme initialDirection="ltr">
      <div style={{ padding: '40px', maxWidth: '400px', margin: '0 auto' }}>
        <h3 style={{ fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-default)' }}>
          Select Finish Level
        </h3>
        <SelectList
          options={ltrOptions}
          value={selectedValue}
          onChange={setSelectedValue}
          placeholder="Select a finish level..."
        />
        <p style={{ fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-secondary)', marginTop: '20px', minHeight: '20px' }}>
          {selectedValue ? `Selected: ${ltrOptions.find(o => o.value === selectedValue)?.label}` : 'No level selected.'}
        </p>
      </div>
    </DoronnahumTheme>
  );
};

export const DarkThemeWithPreselection = () => {
  const [selectedValue, setSelectedValue] = useState<string | null>('quality');

  return (
    <DoronnahumTheme initialTheme="dark">
      <div style={{ padding: '40px', maxWidth: '400px', margin: '0 auto', background: 'var(--colors-surface-background)', height: '300px' }}>
        <h3 style={{ fontFamily: 'var(--typography-font-family)', color: 'var(--colors-text-default)' }}>
          רמת גימור קיימת (מצב כהה)
        </h3>
        <SelectList
          options={finishLevelOptions}
          value={selectedValue}
          onChange={setSelectedValue}
          placeholder="בחר רמת גימור..."
        />
      </div>
    </DoronnahumTheme>
  );
};
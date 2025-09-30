import React, { useState } from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { TextInput } from './text-input.js';

const containerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '24px',
  maxWidth: '400px',
  margin: '0 auto',
};

export const BasicTextInput = () => {
  const [value, setValue] = useState('');

  return (
    <DoronnahumTheme>
      <div style={containerStyle}>
        <TextInput
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="לדוגמה: סלון, מטבח, חדר שינה"
        />
      </div>
    </DoronnahumTheme>
  );
};

export const PreFilledTextInput = () => {
  const [value, setValue] = useState('120');

  return (
    <DoronnahumTheme>
      <div style={containerStyle}>
        <TextInput
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="שטח בנוי (מ״ר)"
        />
      </div>
    </DoronnahumTheme>
  );
};

export const NumberInput = () => {
  const [value, setValue] = useState('3');

  return (
    <DoronnahumTheme>
      <div style={containerStyle}>
        <TextInput
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="מספר קומות"
        />
      </div>
    </DoronnahumTheme>
  );
};
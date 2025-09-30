import React, { useState } from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Dropdown } from './dropdown.js';

const containerStyle: React.CSSProperties = {
  padding: 'var(--spacing-large) var(--spacing-x4)',
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--spacing-x4)',
  height: '300px', // to ensure dropdown has space to open
};

const placeholderButtonStyle: React.CSSProperties = {
  fontFamily: 'var(--typography-font-family)',
  fontSize: 'var(--typography-sizes-body-default)',
  padding: 'var(--spacing-small) var(--spacing-default)',
  border: 'var(--borders-default-width) var(--borders-default-style) var(--borders-default-color)',
  borderRadius: 'var(--borders-radius-medium)',
  backgroundColor: 'var(--colors-surface-primary)',
  color: 'var(--colors-text-default)',
  cursor: 'var(--interactions-cursor-pointer)',
  transition: 'background-color var(--interactions-transitions-duration-fast)',
};

const dropdownContentStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--spacing-small)',
};

const menuItemStyle: React.CSSProperties = {
  fontFamily: 'var(--typography-font-family)',
  padding: 'var(--spacing-small)',
  borderRadius: 'var(--borders-radius-small)',
  cursor: 'var(--interactions-cursor-pointer)',
  textAlign: 'right',
  color: 'var(--colors-text-default)',
  backgroundColor: 'transparent',
  border: 'none',
  width: '100%'
};


export const BasicDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DoronnahumTheme>
      <div style={containerStyle}>
        <Dropdown
          open={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          placeholder={<button style={placeholderButtonStyle}>בחר רמת גימור</button>}
        >
          <div style={dropdownContentStyle}>
            <button style={menuItemStyle}>חסכוני: 6,000–8,000 ₪/מ"ר</button>
            <button style={menuItemStyle}>סטנדרט: 8,000–11,000 ₪/מ"ר</button>
            <button style={menuItemStyle}>איכותי: 11,000–15,000 ₪/מ"ר</button>
            <button style={menuItemStyle}>פרימיום: 15,000 ₪/מ"ר ומעלה</button>
          </div>
        </Dropdown>
      </div>
    </DoronnahumTheme>
  );
};

export const RightAlignedDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DoronnahumTheme>
      <div style={{...containerStyle, alignItems: 'flex-end' }}>
        <Dropdown
          open={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          openPosition="bottom-right"
          placeholder={<button style={placeholderButtonStyle}>אפשרויות</button>}
        >
          <div style={dropdownContentStyle}>
            <button style={menuItemStyle}>שמור גרסה</button>
            <button style={menuItemStyle}>שתף אומדן</button>
            <button style={menuItemStyle}>הדפס דוח</button>
          </div>
        </Dropdown>
      </div>
    </DoronnahumTheme>
  );
};


export const RichContentDropdown = () => {
  const [isOpen, setIsOpen] = useState(true);

  const richContentStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-default)',
    alignItems: 'center',
    padding: 'var(--spacing-small)'
  };
  
  const imageStyle: React.CSSProperties = {
      width: '100%',
      height: 'auto',
      borderRadius: 'var(--borders-radius-medium)',
      marginBottom: 'var(--spacing-small)'
  };

  return (
    <DoronnahumTheme>
      <div style={containerStyle}>
        <Dropdown
          open={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          placeholder={<button style={placeholderButtonStyle}>פתח תפריט מידע</button>}
        >
            <div style={richContentStyle}>
                <img 
                    src="https://images.unsplash.com/photo-1587401511935-a7f87afadf2f?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxpbnRlcmFjdGl2ZSUyMGRhc2hib2FyZSUyMHdpdGglMjBkYXRhJTIwb3ZlcmxheXxlbnwxfDB8fGJsdWV8MTc1OTE2NTk0NHww&ixlib=rb-4.1.0" 
                    alt="Data analysis chart"
                    style={imageStyle}
                />
                <h4 style={{ margin: 0, fontFamily: 'var(--typography-font-family)', fontSize: 'var(--typography-sizes-heading-h5)' }}>יועץ AI</h4>
                <p style={{ margin: 0, textAlign: 'center', color: 'var(--colors-text-secondary)', fontSize: 'var(--typography-sizes-body-small)' }}>
                   היועץ יכול לספק מידע נוסף, יתרונות וחסרונות, ומשמעויות של החלטות שונות.
                </p>
                <button style={{...placeholderButtonStyle, width: '100%', backgroundColor: 'var(--colors-primary)', color: 'var(--colors-text-inverse)'}}>
                    התחל שיחה
                </button>
            </div>
        </Dropdown>
      </div>
    </DoronnahumTheme>
  );
};
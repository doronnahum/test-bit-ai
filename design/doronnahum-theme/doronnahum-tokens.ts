/**
 * Doron Nahum theme tokens.
 * Include all tokens in this object.
 */
export function doronnahumTokens() {
  const tokens = {
    /**
     * Color Palette
     */
    colors: {
      primary: {
        default: '#1976D2', // Professional and trustworthy blue
        hover: '#1565C0', // Darker shade for hover
        active: '#0D47A1', // Even darker for active states
      },
      secondary: {
        default: '#F5F5F5', // Light gray for secondary elements
        hover: '#EEEEEE',
        active: '#E0E0E0',
      },
      surface: {
        background: '#F8F9FA', // Clean, light background
        primary: '#FFFFFF', // Primary content surface (cards, etc.)
        secondary: '#F1F3F5', // Secondary surface for subtle differentiation
      },
      text: {
        primary: '#212529', // High-contrast dark gray for readability
        secondary: '#6C757D', // Softer gray for secondary text
        inverse: '#FFFFFF', // White text for dark backgrounds
      },
      status: {
        positive: { default: '#28A745', subtle: '#D4EDDA' },
        negative: { default: '#DC3545', subtle: '#F8D7DA' },
        warning: { default: '#FFC107', subtle: '#FFF3CD' },
        info: { default: '#17A2B8', subtle: '#D1ECF1' },
      },
      overlay: 'rgba(33, 37, 41, 0.5)',
      finishLevel: {
        economical: '#A5D6A7', // Muted, earthy green
        standard: '#64B5F6', // Reliable, clear blue
        quality: '#7E57C2', // Rich, deep purple
        premium: '#FFB300', // Sophisticated gold/amber
      }
    },

    borders: {
      default: {
        color: '#DEE2E6',
        width: '1px',
        style: 'solid',
      },
      focus: {
        color: '#1976D2',
        width: '2px',
        style: 'solid',
        offset: '2px', 
      },
      radius: {
        small: '4px',
        medium: '8px',
        large: '16px',
        circle: '50%',
      },
    },

    /**
     * Typography System
     */
    typography: {
      fontFamily: "'Rubik', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      sizes: {
        display: { large: '56px', medium: '48px', small: '40px' },
        heading: {
          h1: '36px',
          h2: '32px',
          h3: '28px',
          h4: '24px',
          h5: '20px',
          h6: '18px',
        },
        body: { large: '18px', medium: '16px', default: '16px', small: '14px' },
        caption: { default: '12px', medium: '14px' },
      },
      lineHeight: {
        base: '1.6',
        heading: '1.3',
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semiBold: '600',
        bold: '700',
      },
      letterSpacing: {
        tight: '-0.01em',
        normal: '0',
        wide: '0.02em',
      },
    },

    /**
     * Spacing & Layout
     */
    spacing: {
      default: '8px',
      small: '4px',
      large: '16px',
      xl: '24px',
      x4: '32px',
    },

    layout: {
      maxPageWidth: '1440px',
      gutter: '24px',
    },

    /**
     * Visual Effects
     */
    effects: {
      shadows: {
        xs: '0 1px 2px rgba(0, 0, 0, 0.05)',
        small: '0 2px 4px rgba(0, 0, 0, 0.07)',
        medium: '0 4px 8px rgba(0, 0, 0, 0.08)',
        large: '0 8px 16px rgba(0, 0, 0, 0.1)',
        xLarge: '0 12px 24px rgba(0, 0, 0, 0.12)',
        inset: 'inset 0 1px 2px rgba(0, 0, 0, 0.07)',
        raised: '0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.08)',
      },
      opacity: { disabled: '0.5', hover: '0.8', faint: '0.2', semiOpaque: '0.7' },
      gradients: {
        primary: 'linear-gradient(to right, #1976D2, #2196F3)',
        secondary: 'linear-gradient(to bottom, #F5F5F5, #FFFFFF)',
        radial: 'radial-gradient(circle, #1976D2, #0D47A1)',
      },
      blur: {
        small: 'blur(4px)',
        medium: 'blur(8px)',
        large: 'blur(16px)',
      },
    },    

    /**
     * Interaction & Motion
     */
    interactions: {
      cursor: { pointer: 'pointer', disabled: 'not-allowed', text: 'text', grab: 'grab', grabbing: 'grabbing' },
      zIndex: { base: '1', modal: '1000', tooltip: '1100', overlay: '900', sticky: '500' },
      transitions: {
        duration: { fast: '0.15s', medium: '0.3s', slow: '0.5s', verySlow: '1s' },
        easing: {
          easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
          easeOut: 'ease-out',
          easeIn: 'ease-in',
          spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        },
        property: {
          all: 'all',
          transform: 'transform',
          opacity: 'opacity',
          color: 'color',
          shadow: 'box-shadow',
        },
      },
      hoverEffect: {
        scale: 'scale(1.03)',
        translateY: 'translateY(-2px)',
        shadow: '0px 6px 12px rgba(0, 0, 0, 0.12)',
      },
    },
  };

  return tokens;
}

/**
 * Use tokens from this schema as css variables in your components.
 * For example, use `surfaceColor` as css variable `--surface-color`
 */
export type DoronnahumThemeSchema = ReturnType<typeof doronnahumTokens>;
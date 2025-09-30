import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Card } from './card.js';

const cardWrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--spacing-large)',
  padding: 'var(--spacing-large)'
};

const cardStyle: React.CSSProperties = { width: '320px' };

export const BasicCards = () => (
  <DoronnahumTheme>
    <div style={cardWrapperStyle}>
      <Card
        title="Initial Planning (Elevated)"
        style={cardStyle}
        variant="elevated"
      >
        <p style={{ margin: 0, color: 'var(--colors-text-secondary)', fontSize: 'var(--typography-sizes-body-default)' }}>
          Reduce uncertainty and empower private builders with a powerful decision-making tool. This is the default 'elevated' style.
        </p>
      </Card>
      <Card
        title="Initial Planning (Bordered)"
        style={cardStyle}
        variant="default"
      >
        <p style={{ margin: 0, color: 'var(--colors-text-secondary)', fontSize: 'var(--typography-sizes-body-default)' }}>
          A flat card with a border for a more subtle appearance. Use the 'default' variant for this style.
        </p>
      </Card>
    </div>
  </DoronnahumTheme>
);

export const InteractiveCardWithImage = () => (
  <DoronnahumTheme>
    <div style={cardWrapperStyle}>
      <Card
        interactive
        style={cardStyle}
        image="https://images.unsplash.com/photo-1584533776759-8100f5f21be9?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwY29uc3RydWN0aW9uJTIwcGxhbm5pbmd8ZW58MXwwfHxibHVlfDE3NTkxNjU5NDB8MA&ixlib=rb-4.1.0"
        imageAlt="black crane under pink sky"
        title="High Value for Money"
      >
        <p style={{ margin: 0, color: 'var(--colors-text-secondary)', fontSize: 'var(--typography-sizes-body-default)' }}>
          Cost range: 8,000–11,000 ₪/m². Click to explore standard specifications.
        </p>
      </Card>
    </div>
  </DoronnahumTheme>
);

export const FullFeaturedCard = () => (
  <DoronnahumTheme>
    <div style={cardWrapperStyle}>
      <Card
        style={cardStyle}
        image="https://images.unsplash.com/photo-1571658609626-85b2c0202954?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwzfHxkaWdpdGFsJTIwY29uc3RydWN0aW9uJTIwcGxhbm5pbmd8ZW58MXwwfHxibHVlfDE3NTkxNjU5NDB8MA&ixlib=rb-4.1.0"
        imageAlt="vehicles parked near crane machines"
        header={<p style={{ margin: 0, fontWeight: 'var(--typography-font-weight-medium)', color: 'var(--colors-text-default)' }}>Premium Specification</p>}
        title="AI-Powered Consultant"
        footer={
          <div style={{ textAlign: 'right', color: 'var(--colors-primary)', fontWeight: 'var(--typography-font-weight-semi-bold)' }}>
            Start Chat
          </div>
        }
      >
        <p style={{ margin: 0, color: 'var(--colors-text-secondary)', fontSize: 'var(--typography-sizes-body-default)' }}>
          Get expert advice, pros & cons, and implications for your decisions, all in real-time.
        </p>
      </Card>
    </div>
  </DoronnahumTheme>
);
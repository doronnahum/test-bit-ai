import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { FeaturesSection } from './features-section.js';
import type { FeatureItem } from './feature-item-type.js';

export const BasicFeaturesSection = () => {
  return (
    <DoronnahumTheme>
      <FeaturesSection />
    </DoronnahumTheme>
  );
};

const customFeatures: FeatureItem[] = [
    {
      title: 'Choose Your Path: Quick or Detailed',
      description:
        'Whether you need a rapid initial estimate from a few basic questions or prefer a deep dive for a comprehensive plan, our platform adapts. Both paths converge to deliver a complete, dynamic, and editable project specification.',
      imageUrl: 'https://images.unsplash.com/photo-1584533776759-8100f5f21be9?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNvbnN0cnVjdGlvbiUyMHBsYW5uaW5nfGVufDF8MHx8Ymx1ZXwxNzU5MTY2NzU0fDA&ixlib=rb-4.1.0',
      imageAlt: 'A lone construction crane against a dramatic pink and blue sky, symbolizing a choice of direction.',
    },
    {
      title: 'Your Complete Project Blueprint',
      description:
        'Upon completion, you receive a full suite of documents: a detailed work specification, a transparent cost breakdown, and a comprehensive report explaining all underlying assumptions. Your plan is ready to be shared, printed, and put into action.',
      imageUrl: 'https://images.unsplash.com/photo-1571658609626-85b2c0202954?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxzbWFydCUyMGNvbnN0cnVjdGlvbiUyMHBsYW5uaW5nfGVufDF8MHx8Ymx1ZXwxNzU5MTY2NzU0fDA&ixlib=rb-4.1.0',
      imageAlt: 'An active construction site with multiple cranes and vehicles, representing a comprehensive and actionable plan.',
    },
];

export const CustomizedFeaturesSection = () => {
    return (
        <DoronnahumTheme>
            <FeaturesSection
                title="Powerful Tools, Simplified"
                subtitle="Explore the core functionalities that make our platform the ultimate co-pilot for your construction journey."
                features={customFeatures}
            />
        </DoronnahumTheme>
    );
};
import React from 'react';
import classNames from 'classnames';
import { SectionLayout } from '@doronnahum/design.layouts.section-layout';
import { Image } from '@doronnahum/design.content.image';
import { Paragraph } from '@doronnahum/design.typography.paragraph';
import type { FeatureItem } from './feature-item-type.js';
import styles from './features-section.module.scss';

const defaultFeatures: FeatureItem[] = [
  {
    title: 'Seamless Initial Planning',
    description:
      'Reduce uncertainty and make informed decisions from day one. Our platform provides clear cost ranges based on your desired finish level—from economical to premium—giving you a realistic budget forecast.',
    imageUrl: 'https://images.unsplash.com/photo-1721244654394-36a7bc2da288?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwzfHxzbWFydCUyMGNvbnN0cnVjdGlvbiUyMHBsYW5uaW5nfGVufDF8MHx8Ymx1ZXwxNzU5MTY2NzU0fDA&ixlib=rb-4.1.0',
    imageAlt: 'Architectural blueprint of a modern villa expansion.',
  },
  {
    title: 'Intuitive Chat-Based Experience',
    description:
      'Ditch the tedious forms. Our conversational interface gathers project details through a natural chat. Skip questions, change answers, and see your cost estimate update in real-time. We even provide market-based defaults if you are unsure.',
    imageUrl: 'https://images.unsplash.com/photo-1655975719898-8f3432eed322?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw3fHxzbWFydCUyMGNvbnN0cnVjdGlvbiUyMHBsYW5uaW5nfGVufDF8MHx8Ymx1ZXwxNzU5MTY2NzU0fDA&ixlib=rb-4.1.0',
    imageAlt: 'Crane constructing a modular building piece, symbolizing a step-by-step process.',
  },
  {
    title: 'Your On-Demand AI Consultant',
    description:
      'Get expert advice whenever you need it. Our integrated AI consultant can be invoked at any step to provide additional information, weigh the pros and cons of different options, and explain the long-term implications of your decisions.',
    imageUrl: 'https://images.unsplash.com/photo-1533818565486-a77748726fe4?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw1fHxzbWFydCUyMGNvbnN0cnVjdGlvbiUyMHBsYW5uaW5nfGVufDF8MHx8Ymx1ZXwxNzU5MTY2NzU0fDA&ixlib=rb-4.1.0',
    imageAlt: 'Modern high-rise building, representing advanced technology and intelligence.',
  },
  {
    title: 'Actionable & Shareable Deliverables',
    description:
      'Receive a complete set of documents at the end of the process: a detailed work specification, an up-to-date cost estimate broken down by category, and a full report explaining all assumptions. Easily save, share, and print your final plan.',
    imageUrl: 'https://images.unsplash.com/photo-1721244653652-268631ec049a?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw0fHxzbWFydCUyMGNvbnN0cnVjdGlvbiUyMHBsYW5uaW5nfGVufDF8MHx8Ymx1ZXwxNzU5MTY2NzU0fDA&ixlib=rb-4.1.0',
    imageAlt: 'Architectural plan showing facade and floor plans, representing the final output.',
  },
];


export type FeaturesSectionProps = {
  /**
   * Main title for the features section.
   */
  title?: string;
  /**
   * Subtitle or introductory text for the section.
   */
  subtitle?: string;
  /**
   * An array of feature items to display.
   */
  features?: FeatureItem[];
  /**
   * Additional class name for custom styling.
   */
  className?: string;
  /**
   * Inline styles for the section container.
   */
  style?: React.CSSProperties;
};

/**
 * A section for showcasing the key features of the builder platform.
 * It displays features with images and descriptions in a modern, alternating layout.
 */
export function FeaturesSection({
  title = 'From Vision to Reality',
  subtitle = 'Our platform is designed to simplify every phase of your construction project, providing clarity, control, and confidence.',
  features = defaultFeatures,
  className,
  style,
}: FeaturesSectionProps) {
  return (
    <SectionLayout
      title={title}
      subtitle={subtitle}
      className={classNames(className)}
      style={style}
    >
      <div className={styles.featuresGrid}>
        {features.map((feature, index) => (
          <div key={index} className={styles.featureItem}>
            <div className={styles.imageContainer}>
              <Image src={feature.imageUrl} alt={feature.imageAlt} />
            </div>
            <div className={styles.textContainer}>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <Paragraph>{feature.description}</Paragraph>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
/**
 * Represents a single feature item to be displayed in the features section.
 */
export type FeatureItem = {
  /**
   * The title of the feature.
   */
  title: string;
  /**
   * A detailed description of the feature.
   */
  description: string;
  /**
   * URL for the feature's representative image.
   */
  imageUrl: string;
  /**
   * Alt text for the feature's image, for accessibility.
   */
  imageAlt: string;
};
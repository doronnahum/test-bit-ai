import { SpecificationItem, PlainSpecificationItem } from "@doronnahum/specifications.entities.specification-item";

/**
 * Plain object representation of a specification.
 */
export type PlainSpecification = {
  /**
   * Unique identifier for the specification.
   */
  id: string;

  /**
   * Name of the specification.
   */
  name: string;

  /**
   * Detailed description of the specification.
   */
  description: string;

  /**
   * An array of specification items.
   */
  items: PlainSpecificationItem[];

  /**
   * ISO string for the creation date of the specification.
   */
  createdAt: string;

  /**
   * ISO string for the last update date of the specification.
   */
  updatedAt: string;
};

/**
 * Represents a specification, which is a collection of specification items.
 */
export class Specification {
  constructor(
    /**
     * Unique identifier for the specification.
     */
    readonly id: string,

    /**
     * Name of the specification.
     */
    readonly name: string,

    /**
     * Detailed description of the specification.
     */
    readonly description: string,

    /**
     * An array of specification items.
     */
    readonly items: SpecificationItem[],

    /**
     * The creation date of the specification.
     */
    readonly createdAt: Date,

    /**
     * The last update date of the specification.
     */
    readonly updatedAt: Date
  ) {}

  /**
   * Serializes the Specification instance into a plain object.
   * @returns A plain object representation of the specification.
   */
  toObject(): PlainSpecification {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      items: this.items.map(item => item.toObject()),
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }

  /**
   * Creates a Specification instance from a plain object.
   * @param plainSpecification - The plain object to deserialize.
   * @returns A new Specification instance.
   */
  static from(plainSpecification: PlainSpecification): Specification {
    const { id, name, description, items = [], createdAt, updatedAt } = plainSpecification;
    return new Specification(
      id,
      name,
      description,
      items.map(SpecificationItem.from),
      new Date(createdAt),
      new Date(updatedAt)
    );
  }
}
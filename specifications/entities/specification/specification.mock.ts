import { v4 as uuidv4 } from 'uuid';
import { Specification } from "./specification.js";

/**
 * Generates mock specification data for development and testing.
 * @returns An array of mock Specification instances.
 */
export function mockSpecifications() {
  const now = new Date();
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  return [
    Specification.from({
      id: uuidv4(),
      name: 'My First Home Specification',
      description: 'A standard specification for a 120sqm single-family home.',
      items: [
        {
          id: uuidv4(),
          name: 'Foundation Works',
          description: 'Concrete foundation and related earthworks.',
          quantity: 1,
          costRanges: [
            { finishLevel: 'standard', minCost: 10000, maxCost: 15000 },
            { finishLevel: 'premium', minCost: 15000, maxCost: 25000 },
          ],
          createdAt: yesterday.toISOString(),
          updatedAt: now.toISOString(),
        },
        {
          id: uuidv4(),
          name: 'Flooring',
          description: 'Tiling for all rooms.',
          quantity: 120,
          costRanges: [
            { finishLevel: 'economical', minCost: 50, maxCost: 80 },
            { finishLevel: 'standard', minCost: 80, maxCost: 150 },
            { finishLevel: 'quality', minCost: 150, maxCost: 250 },
          ],
          createdAt: yesterday.toISOString(),
          updatedAt: now.toISOString(),
        }
      ],
      createdAt: yesterday.toISOString(),
      updatedAt: now.toISOString(),
    }),
    Specification.from({
      id: uuidv4(),
      name: 'Luxury Villa Plan',
      description: 'High-end specification for a luxury villa with premium finishes.',
      items: [
        {
          id: uuidv4(),
          name: 'Smart Home System',
          description: 'Fully integrated smart home automation.',
          quantity: 1,
          costRanges: [
            { finishLevel: 'premium', minCost: 20000, maxCost: 50000 },
          ],
          createdAt: yesterday.toISOString(),
          updatedAt: now.toISOString(),
        }
      ],
      createdAt: yesterday.toISOString(),
      updatedAt: now.toISOString(),
    }),
  ];
}
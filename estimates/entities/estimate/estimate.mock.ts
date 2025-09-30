import { v4 as uuidv4 } from 'uuid';
import { Estimate } from './estimate.js';

/**
 * Creates mock estimates for development and testing purposes.
 * @returns An array of mock Estimate instances.
 */
export function mockEstimates() {
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  return [
    Estimate.from({
      id: uuidv4(),
      name: 'Modern Family Home',
      description: 'Initial estimate for a 150sqm modern family home.',
      items: [
        {
          specificationItemId: uuidv4(),
          finishLevel: 'standard',
          quantity: 150,
          cost: 1200000,
        },
        {
          specificationItemId: uuidv4(),
          finishLevel: 'high-quality',
          quantity: 1,
          cost: 80000,
        },
      ],
      totalCost: 1280000,
      createdAt: yesterday.toISOString(),
      updatedAt: now.toISOString(),
    }),
    Estimate.from({
      id: uuidv4(),
      name: 'Cozy Cottage Renovation',
      description: 'Estimate for renovating a 80sqm cottage.',
      items: [
        {
          specificationItemId: uuidv4(),
          finishLevel: 'economical',
          quantity: 80,
          cost: 480000,
        },
      ],
      totalCost: 480000,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    }),
  ];
}
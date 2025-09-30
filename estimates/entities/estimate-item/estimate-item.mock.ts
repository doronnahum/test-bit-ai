import { v4 as uuidv4 } from 'uuid';
import { EstimateItem } from './estimate-item.js';

/**
 * Creates an array of mock EstimateItem instances for testing and development.
 * @returns {EstimateItem[]} An array of mock estimate items.
 */
export function mockEstimateItems(): EstimateItem[] {
  return [
    EstimateItem.from({
      id: uuidv4(),
      specificationItemId: 'spec-001',
      name: 'Concrete Foundation',
      description: 'Standard reinforced concrete foundation for residential buildings.',
      quantity: 120,
      unit: 'm³',
      finishLevel: 'standard',
      costRange: { min: 700, max: 900 },
      cost: 96000,
    }),
    EstimateItem.from({
      id: uuidv4(),
      specificationItemId: 'spec-002',
      name: 'Exterior Walls',
      description: '20cm insulated concrete block walls.',
      quantity: 300,
      unit: 'm²',
      finishLevel: 'quality',
      costRange: { min: 250, max: 400 },
      cost: 97500,
    }),
    EstimateItem.from({
      id: uuidv4(),
      specificationItemId: 'spec-003',
      name: 'Premium Windows',
      description: 'Triple-glazed aluminum frame windows.',
      quantity: 15,
      unit: 'pcs',
      finishLevel: 'premium',
      costRange: { min: 1500, max: 2500 },
      cost: 30000,
    }),
    EstimateItem.from({
      id: uuidv4(),
      specificationItemId: 'spec-004',
      name: 'Basic Electrical Wiring',
      description: 'Basic electrical wiring for a 100sqm apartment.',
      quantity: 1,
      unit: 'lot',
      finishLevel: 'economy',
      costRange: { min: 8000, max: 12000 },
      cost: 10000,
    }),
  ];
}
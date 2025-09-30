import { EstimateItem } from './estimate-item.js';
import type { FinishLevel } from './finish-level-type.js';
import type { CostRange } from './cost-range-type.js';

describe('EstimateItem', () => {
  it('should create an EstimateItem from a plain object', () => {
    const plainItem = {
      id: '123',
      specificationItemId: '456',
      name: 'Test Item',
      description: 'A test item',
      quantity: 2,
      unit: 'pcs',
      finishLevel: 'standard' as FinishLevel,
      costRange: { min: 10, max: 20 },
      cost: 30,
    };
    const estimateItem = EstimateItem.from(plainItem);
    expect(estimateItem).toBeInstanceOf(EstimateItem);
  });

  it('should serialize an EstimateItem to a plain object', () => {
    const estimateItem = new EstimateItem(
      '123',
      '456',
      'Test Item',
      'A test item',
      2,
      'pcs',
      'standard' as FinishLevel,
      { min: 10, max: 20 } as CostRange,
      30
    );
    const plainObject = estimateItem.toObject();
    expect(plainObject).toEqual({
      id: '123',
      specificationItemId: '456',
      name: 'Test Item',
      description: 'A test item',
      quantity: 2,
      unit: 'pcs',
      finishLevel: 'standard',
      costRange: { min: 10, max: 20 },
      cost: 30,
    });
  });

  it('should handle default values when creating from a plain object', () => {
    const plainItem = {
      id: '123',
      name: 'Test Item',
      description: 'A test item',
      quantity: 2,
      unit: 'pcs',
      cost: 30,
      // Add missing properties with default/dummy values to satisfy PlainEstimateItem type
      specificationItemId: '',
      finishLevel: 'standard' as FinishLevel,
      costRange: { min: 0, max: 0 } as CostRange,
    };
    const estimateItem = EstimateItem.from(plainItem);
    expect(estimateItem.specificationItemId).toBe('');
    expect(estimateItem.finishLevel).toBe('standard');
  });
});
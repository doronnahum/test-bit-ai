import { describe, it, expect } from 'vitest';
import { SpecificationItem } from './specification-item.js';
import { CostRange } from './cost-range.js';

describe('SpecificationItem', () => {
  it('should create a SpecificationItem instance from a plain object', () => {
    const plainItem = {
      id: '123',
      name: 'Sample Item',
      description: 'A sample item for testing',
      quantity: 10,
      costRanges: [{ finishLevel: 'standard', minCost: 100, maxCost: 200 }],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const item = SpecificationItem.from(plainItem);

    expect(item).toBeInstanceOf(SpecificationItem);
    expect(item.id).toBe(plainItem.id);
    expect(item.name).toBe(plainItem.name);
  });

  it('should serialize a SpecificationItem instance into a plain object', () => {
    const now = new Date();
    const item = new SpecificationItem(
      '123',
      'Sample Item',
      'A sample item for testing',
      10,
      [new CostRange('standard', 100, 200)],
      now,
      now
    );

    const plainItem = item.toObject();

    expect(plainItem.id).toBe('123');
    expect(plainItem.name).toBe('Sample Item');
    expect(plainItem.createdAt).toBe(now.toISOString());
    expect(plainItem.updatedAt).toBe(now.toISOString());
  });

  it('should handle costRanges correctly when converting from plain object', () => {
    const plainItem = {
      id: '123',
      name: 'Sample Item',
      description: 'A sample item for testing',
      quantity: 10,
      costRanges: [{ finishLevel: 'economical', minCost: 50, maxCost: 100 }],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const item = SpecificationItem.from(plainItem);

    expect(item.costRanges).toBeInstanceOf(Array);
    expect(item.costRanges.length).toBe(1);
    expect(item.costRanges[0]).toBeInstanceOf(CostRange);
    expect(item.costRanges[0].finishLevel).toBe('economical');
  });
});
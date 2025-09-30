import { Estimate } from './estimate.js';
import { mockEstimates } from './estimate.mock.js';

describe('Estimate', () => {
  it('has a Estimate.from() method', () => {
    expect(Estimate.from).toBeTruthy();
  });

  it('should create an Estimate object from a plain object', () => {
    const mockEstimate = mockEstimates()[0];
    // Convert the mock Estimate instance to a PlainEstimate object before passing to from()
    const estimate = Estimate.from(mockEstimate.toObject()); 
    expect(estimate.id).toBe(mockEstimate.id);
    expect(estimate.name).toBe(mockEstimate.name);
  });

  it('should serialize an Estimate object into a plain object', () => {
    const mockEstimate = mockEstimates()[0];
    const estimate = Estimate.from(mockEstimate.toObject()); // Ensure a valid Estimate instance for serialization
    const plainEstimate = estimate.toObject();
    expect(plainEstimate.id).toBe(estimate.id);
    expect(plainEstimate.name).toBe(estimate.name);
  });
});
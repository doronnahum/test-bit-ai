import { Specification } from './specification.js';
import { mockSpecifications } from './specification.mock.js';

describe('Specification', () => {
  it('should create a Specification instance from a plain object', () => {
    const mock = mockSpecifications()[0];
    expect(Specification.from).toBeTruthy();
    const specification = Specification.from(mock.toObject());
    expect(specification).toBeInstanceOf(Specification);
  });

  it('should serialize a Specification instance into a plain object', () => {
    const mock = mockSpecifications()[0];
    const specification = Specification.from(mock.toObject());
    const plainObject = specification.toObject();
    expect(typeof plainObject.id).toBe('string');
    expect(typeof plainObject.name).toBe('string');
  });

  it('has a mockSpecifications() method', () => {
    const mock = mockSpecifications();
    expect(mock.length).toBeGreaterThan(0);
  });
});
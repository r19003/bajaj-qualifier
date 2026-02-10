const { computeHcf } = require('../src/services/hcf');

describe('HCF Service', () => {
  it('should compute HCF of array', () => {
    expect(computeHcf([24, 36, 60])).toBe(12);
  });

  it('should compute HCF of two numbers', () => {
    expect(computeHcf([12, 18])).toBe(6);
  });

  it('should return the number for single element', () => {
    expect(computeHcf([15])).toBe(15);
  });

  it('should handle negative numbers', () => {
    expect(computeHcf([-24, 36])).toBe(12);
  });
});

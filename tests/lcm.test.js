const { gcd, computeLcm } = require('../src/services/lcm');

describe('LCM Service', () => {
  describe('gcd', () => {
    it('should compute GCD of two numbers', () => {
      expect(gcd(12, 18)).toBe(6);
      expect(gcd(24, 36)).toBe(12);
    });

    it('should handle negative numbers', () => {
      expect(gcd(-12, 18)).toBe(6);
    });
  });

  describe('computeLcm', () => {
    it('should compute LCM of array', () => {
      expect(computeLcm([12, 18, 24])).toBe(72);
    });

    it('should compute LCM of two numbers', () => {
      expect(computeLcm([4, 6])).toBe(12);
    });

    it('should return the number for single element', () => {
      expect(computeLcm([5])).toBe(5);
    });

    it('should return 0 if array contains 0', () => {
      expect(computeLcm([0, 5, 10])).toBe(0);
    });
  });
});

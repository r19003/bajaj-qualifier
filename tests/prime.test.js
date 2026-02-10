const { isPrime, filterPrimes } = require('../src/services/prime');

describe('Prime Service', () => {
  describe('isPrime', () => {
    it('should return false for numbers less than 2', () => {
      expect(isPrime(0)).toBe(false);
      expect(isPrime(1)).toBe(false);
      expect(isPrime(-5)).toBe(false);
    });

    it('should return true for 2', () => {
      expect(isPrime(2)).toBe(true);
    });

    it('should return true for prime numbers', () => {
      expect(isPrime(3)).toBe(true);
      expect(isPrime(7)).toBe(true);
      expect(isPrime(11)).toBe(true);
      expect(isPrime(97)).toBe(true);
    });

    it('should return false for non-prime numbers', () => {
      expect(isPrime(4)).toBe(false);
      expect(isPrime(9)).toBe(false);
      expect(isPrime(100)).toBe(false);
    });
  });

  describe('filterPrimes', () => {
    it('should filter prime numbers from array', () => {
      expect(filterPrimes([2, 4, 7, 9, 11])).toEqual([2, 7, 11]);
    });

    it('should return empty array for no primes', () => {
      expect(filterPrimes([4, 6, 8, 9])).toEqual([]);
    });

    it('should return empty array for empty input', () => {
      expect(filterPrimes([])).toEqual([]);
    });
  });
});

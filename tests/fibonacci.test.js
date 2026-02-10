const { generateFibonacci } = require('../src/services/fibonacci');

describe('Fibonacci Service', () => {
  it('should return empty array for n=0', () => {
    expect(generateFibonacci(0)).toEqual([]);
  });

  it('should return [0] for n=1', () => {
    expect(generateFibonacci(1)).toEqual([0]);
  });

  it('should return [0, 1] for n=2', () => {
    expect(generateFibonacci(2)).toEqual([0, 1]);
  });

  it('should return first 7 fibonacci numbers', () => {
    expect(generateFibonacci(7)).toEqual([0, 1, 1, 2, 3, 5, 8]);
  });

  it('should return first 10 fibonacci numbers', () => {
    expect(generateFibonacci(10)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
  });
});

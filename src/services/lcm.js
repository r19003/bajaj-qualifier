/* LCM computation using Euclidean GCD algorithm */

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function lcmTwo(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

function computeLcm(numbers) {
  return numbers.reduce((acc, num) => lcmTwo(acc, num), numbers[0]);
}

module.exports = { gcd, computeLcm };

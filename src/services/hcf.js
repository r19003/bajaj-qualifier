/* HCF (GCD) computation using reduce */

const { gcd } = require('./lcm');

function computeHcf(numbers) {
  return numbers.reduce((acc, num) => gcd(acc, Math.abs(num)));
}

module.exports = { computeHcf };

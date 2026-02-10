/* Input validation functions for all supported operations */

const { ALLOWED_KEYS, MAX_FIBONACCI_LIMIT, MAX_AI_PROMPT_LENGTH } = require('./constants');

const validateSingleKey = (body) => {
  if (!body || typeof body !== 'object') {
    return { valid: false, message: 'Request body must be a valid JSON object.', code: 'INVALID_JSON' };
  }

  const keys = Object.keys(body).filter(key => ALLOWED_KEYS.includes(key));

  if (keys.length === 0) {
    return { valid: false, message: 'Request body must contain one of: fibonacci, prime, lcm, hcf, AI.', code: 'INVALID_INPUT' };
  }

  if (keys.length > 1) {
    return { valid: false, message: 'Request body must contain exactly one supported key.', code: 'INVALID_INPUT' };
  }

  return { valid: true, key: keys[0] };
};

const validateFibonacciInput = (n) => {
  if (typeof n !== 'number' || !Number.isInteger(n)) {
    return { valid: false, message: 'Fibonacci input must be an integer.', code: 'INVALID_INPUT', status: 400 };
  }
  if (n < 0) {
    return { valid: false, message: 'Fibonacci input must be a non-negative integer.', code: 'VALIDATION_ERROR', status: 422 };
  }
  if (n > MAX_FIBONACCI_LIMIT) {
    return { valid: false, message: `Fibonacci input must not exceed ${MAX_FIBONACCI_LIMIT}.`, code: 'VALIDATION_ERROR', status: 422 };
  }
  return { valid: true };
};

const validatePrimeInput = (arr) => {
  if (!Array.isArray(arr)) {
    return { valid: false, message: 'Prime input must be an array.', code: 'INVALID_INPUT', status: 400 };
  }
  for (const item of arr) {
    if (typeof item !== 'number' || !Number.isInteger(item)) {
      return { valid: false, message: 'Prime array must contain only integers.', code: 'INVALID_INPUT', status: 400 };
    }
  }
  return { valid: true };
};

const validateLcmInput = (arr) => {
  if (!Array.isArray(arr)) {
    return { valid: false, message: 'LCM input must be an array.', code: 'INVALID_INPUT', status: 400 };
  }
  if (arr.length === 0) {
    return { valid: false, message: 'LCM array must not be empty.', code: 'VALIDATION_ERROR', status: 422 };
  }
  for (const item of arr) {
    if (typeof item !== 'number' || !Number.isInteger(item)) {
      return { valid: false, message: 'LCM array must contain only integers.', code: 'INVALID_INPUT', status: 400 };
    }
  }
  return { valid: true };
};

const validateHcfInput = (arr) => {
  if (!Array.isArray(arr)) {
    return { valid: false, message: 'HCF input must be an array.', code: 'INVALID_INPUT', status: 400 };
  }
  if (arr.length === 0) {
    return { valid: false, message: 'HCF array must not be empty.', code: 'VALIDATION_ERROR', status: 422 };
  }
  for (const item of arr) {
    if (typeof item !== 'number' || !Number.isInteger(item)) {
      return { valid: false, message: 'HCF array must contain only integers.', code: 'INVALID_INPUT', status: 400 };
    }
  }
  return { valid: true };
};

const validateAiInput = (prompt) => {
  if (typeof prompt !== 'string') {
    return { valid: false, message: 'AI input must be a string.', code: 'INVALID_INPUT', status: 400 };
  }
  const trimmed = prompt.trim();
  if (trimmed.length === 0) {
    return { valid: false, message: 'AI input must not be empty.', code: 'INVALID_INPUT', status: 400 };
  }
  if (trimmed.length > MAX_AI_PROMPT_LENGTH) {
    return { valid: false, message: `AI input must not exceed ${MAX_AI_PROMPT_LENGTH} characters.`, code: 'INVALID_INPUT', status: 400 };
  }
  return { valid: true };
};

module.exports = {
  validateSingleKey,
  validateFibonacciInput,
  validatePrimeInput,
  validateLcmInput,
  validateHcfInput,
  validateAiInput
};

/* Main BFHL endpoint - handles fibonacci, prime, lcm, hcf, and AI operations */

const express = require('express');
const { successResponse, errorResponse } = require('../utils/response');
const {
  validateSingleKey,
  validateFibonacciInput,
  validatePrimeInput,
  validateLcmInput,
  validateHcfInput,
  validateAiInput
} = require('../utils/validation');
const { generateFibonacci } = require('../services/fibonacci');
const { filterPrimes } = require('../services/prime');
const { computeLcm } = require('../services/lcm');
const { computeHcf } = require('../services/hcf');
const { getAiAnswer } = require('../services/ai');

const router = express.Router();

router.post('/bfhl', async (req, res) => {
  try {
    const body = req.body;

    const keyValidation = validateSingleKey(body);
    if (!keyValidation.valid) {
      return res.status(400).json(errorResponse(keyValidation.message, keyValidation.code));
    }

    const key = keyValidation.key;
    const value = body[key];

    switch (key) {
      case 'fibonacci': {
        const validation = validateFibonacciInput(value);
        if (!validation.valid) {
          return res.status(validation.status).json(errorResponse(validation.message, validation.code));
        }
        return res.json(successResponse(generateFibonacci(value)));
      }

      case 'prime': {
        const validation = validatePrimeInput(value);
        if (!validation.valid) {
          return res.status(validation.status).json(errorResponse(validation.message, validation.code));
        }
        return res.json(successResponse(filterPrimes(value)));
      }

      case 'lcm': {
        const validation = validateLcmInput(value);
        if (!validation.valid) {
          return res.status(validation.status).json(errorResponse(validation.message, validation.code));
        }
        return res.json(successResponse(computeLcm(value)));
      }

      case 'hcf': {
        const validation = validateHcfInput(value);
        if (!validation.valid) {
          return res.status(validation.status).json(errorResponse(validation.message, validation.code));
        }
        return res.json(successResponse(computeHcf(value)));
      }

      case 'AI': {
        const validation = validateAiInput(value);
        if (!validation.valid) {
          return res.status(validation.status).json(errorResponse(validation.message, validation.code));
        }
        return res.json(successResponse(await getAiAnswer(value)));
      }

      default:
        return res.status(400).json(errorResponse('Unsupported operation.', 'INVALID_INPUT'));
    }
  } catch (error) {
    console.error('BFHL error:', error);
    return res.status(500).json(errorResponse('Internal server error.', 'INTERNAL_ERROR'));
  }
});

module.exports = router;

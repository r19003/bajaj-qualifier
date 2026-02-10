/* Health check endpoint */

const express = require('express');
const { successResponse } = require('../utils/response');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json(successResponse());
});

module.exports = router;

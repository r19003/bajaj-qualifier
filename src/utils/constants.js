/* Application configuration and environment variables */

require('dotenv').config();

module.exports = {
  OFFICIAL_EMAIL: process.env.OFFICIAL_EMAIL || 'raina2504.be23@chitkara.edu.in',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  PORT: process.env.PORT || 3000,
  MAX_FIBONACCI_LIMIT: 10000,
  MAX_AI_PROMPT_LENGTH: 500,
  AI_TIMEOUT_MS: 8000,
  ALLOWED_KEYS: ['fibonacci', 'prime', 'lcm', 'hcf', 'AI']
};

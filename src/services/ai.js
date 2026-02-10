/* Gemini AI integration with timeout and single-word extraction */

const axios = require('axios');
const { GEMINI_API_KEY, AI_TIMEOUT_MS } = require('../utils/constants');

async function getAiAnswer(prompt) {
  if (!GEMINI_API_KEY) return 'Unknown';

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: `Answer in one word: ${prompt.trim()}` }] }]
      },
      { timeout: AI_TIMEOUT_MS, headers: { 'Content-Type': 'application/json' } }
    );

    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = text.trim().replace(/[.,!?;:'"]/g, '');
    return cleaned.split(/\s+/)[0] || 'Unknown';
  } catch (error) {
    console.error('AI API error:', error.response?.data || error.message);
    return 'Unknown';
  }
}

module.exports = { getAiAnswer };

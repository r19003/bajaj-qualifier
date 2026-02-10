/* Standardized API response builders */

const { OFFICIAL_EMAIL } = require('./constants');

const successResponse = (data) => {
  const response = {
    is_success: true,
    official_email: OFFICIAL_EMAIL
  };
  if (data !== undefined) {
    response.data = data;
  }
  return response;
};

const errorResponse = (message, code) => ({
  is_success: false,
  official_email: OFFICIAL_EMAIL,
  error: { message, code }
});

module.exports = { successResponse, errorResponse };

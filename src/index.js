/* Express application entry point with middleware and error handling */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PORT } = require('./utils/constants');
const { errorResponse } = require('./utils/response');
const healthRouter = require('./routes/health');
const bfhlRouter = require('./routes/bfhl');

const app = express();

app.use(cors());
app.use(express.json({ limit: '50kb' }));

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json(errorResponse('Invalid JSON in request body.', 'INVALID_JSON'));
  }
  next(err);
});

app.use(healthRouter);
app.use(bfhlRouter);

app.use((req, res) => {
  res.status(404).json(errorResponse('Endpoint not found.', 'NOT_FOUND'));
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json(errorResponse('Internal server error.', 'INTERNAL_ERROR'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;

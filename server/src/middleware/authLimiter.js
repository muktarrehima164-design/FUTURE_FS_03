const env = require('../config/env');

module.exports = {
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.AUTH_LIMIT_MAX,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skipSuccessfulRequests: true
};

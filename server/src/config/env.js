const dotenv = require('dotenv');

dotenv.config();

const defaultJwtSecret = 'change_me_in_env';

// Centralized environment config.
// Why: one source of truth for env vars makes configuration safer and easier to change.
const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT) || 5000,
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: Number(process.env.DB_PORT) || 5432,
  DB_NAME: process.env.DB_NAME || 'teqwa_db',
  DB_USER: process.env.DB_USER || 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD || '',
  DB_SSL: process.env.DB_SSL === 'true',
  JWT_SECRET: process.env.JWT_SECRET || defaultJwtSecret,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',
  RATE_LIMIT_WINDOW_MS: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  RATE_LIMIT_MAX: Number(process.env.RATE_LIMIT_MAX) || 100,
  AUTH_LIMIT_MAX: Number(process.env.AUTH_LIMIT_MAX) || 10
};

// Production safety: never allow the default secret in a live deployment.
if (env.NODE_ENV === 'production' && env.JWT_SECRET === defaultJwtSecret) {
  throw new Error('JWT_SECRET must be set in production.');
}

// CORS can accept multiple comma-separated origins for preview deployments.
env.ALLOWED_ORIGINS = env.CLIENT_URL
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

module.exports = env;

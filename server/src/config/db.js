const { Pool } = require('pg');
const env = require('./env');

// PostgreSQL connection pool.
// Why: a pool reuses connections efficiently and is the standard Node/Postgres pattern.
const pool = new Pool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  database: env.DB_NAME,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  ssl: env.DB_SSL ? { rejectUnauthorized: false } : undefined
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err.message);
});

/**
 * All queries are parameterized by passing values separately.
 * This is the main protection against SQL injection.
 */
function query(text, params = []) {
  return pool.query(text, params);
}

async function testConnection() {
  await query('SELECT NOW()');
  return true;
}

module.exports = {
  pool,
  query,
  testConnection
};

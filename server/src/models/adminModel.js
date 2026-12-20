const { query } = require('../config/db');

async function findByEmail(email) {
  const result = await query(
    `SELECT id, name, email, password_hash
     FROM admins
     WHERE LOWER(email) = LOWER($1)
     LIMIT 1`,
    [email]
  );
  return result.rows[0] || null;
}

module.exports = { findByEmail };

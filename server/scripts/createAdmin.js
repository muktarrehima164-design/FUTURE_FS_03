/**
 * Creates or updates an administrator account.
 *
 * Usage (PowerShell):
 *   $env:ADMIN_NAME="Teqwa Admin"
 *   $env:ADMIN_EMAIL="admin@teqwa.local"
 *   $env:ADMIN_PASSWORD="choose-a-strong-password"
 *   npm.cmd run create-admin
 *
 * The password is hashed with bcrypt before storage. Do not commit the password or .env file.
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { pool, query } = require('../src/config/db');

async function main() {
  const fullName = process.env.ADMIN_NAME || 'Teqwa Admin';
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD environment variables first.');
    process.exit(1);
  }

  if (password.length < 10) {
    console.error('Admin password should be at least 10 characters.');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await query(
    `INSERT INTO admins (full_name, email, password_hash)
     VALUES ($1, $2, $3)
     ON CONFLICT (email)
     DO UPDATE SET full_name = EXCLUDED.full_name, password_hash = EXCLUDED.password_hash`,
    [fullName, email, passwordHash]
  );

  console.log(`Admin account ready for: ${email}`);
}

main()
  .catch((error) => {
    console.error('Could not create admin:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });

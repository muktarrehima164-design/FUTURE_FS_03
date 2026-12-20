const { query } = require('../config/db');

function mapInquiry(row) {
  if (!row) return null;
  return {
    id: row.id,
    fullName: row.full_name,
    phone: row.phone,
    message: row.message,
    status: row.status,
    createdAt: row.created_at
  };
}

async function create({ fullName, phone, message }) {
  const result = await query(
    `INSERT INTO inquiries (full_name, phone, message)
     VALUES ($1, $2, $3)
     RETURNING id, full_name, phone, message, status, created_at`,
    [fullName, phone, message]
  );
  return mapInquiry(result.rows[0]);
}

async function list(limit = 50) {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200);
  const result = await query(
    `SELECT id, full_name, phone, message, status, created_at
     FROM inquiries
     ORDER BY created_at DESC
     LIMIT $1`,
    [safeLimit]
  );
  return result.rows.map(mapInquiry);
}

async function updateStatus(id, status) {
  const result = await query(
    `UPDATE inquiries
     SET status = $1
     WHERE id = $2
     RETURNING id, full_name, phone, message, status, created_at`,
    [status, id]
  );
  return mapInquiry(result.rows[0]);
}

module.exports = { create, list, updateStatus };

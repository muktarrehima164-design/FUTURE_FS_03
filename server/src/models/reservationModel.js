const { query } = require('../config/db');

function mapReservation(row) {
  if (!row) return null;
  return {
    id: row.id,
    fullName: row.full_name,
    phone: row.phone,
    date: row.reservation_date,
    time: row.reservation_time,
    partySize: row.party_size,
    note: row.note || '',
    status: row.status,
    createdAt: row.created_at
  };
}

async function create({ fullName, phone, date, time, partySize, note }) {
  const result = await query(
    `INSERT INTO reservations
       (full_name, phone, reservation_date, reservation_time, party_size, note)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING
       id,
       full_name,
       phone,
       reservation_date,
       reservation_time,
       party_size,
       note,
       status,
       created_at`,
    [fullName, phone, date, time, partySize, note || null]
  );
  return mapReservation(result.rows[0]);
}

async function list(limit = 50) {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200);
  const result = await query(
    `SELECT
       id,
       full_name,
       phone,
       reservation_date,
       reservation_time,
       party_size,
       note,
       status,
       created_at
     FROM reservations
     ORDER BY reservation_date DESC, reservation_time DESC, created_at DESC
     LIMIT $1`,
    [safeLimit]
  );
  return result.rows.map(mapReservation);
}

async function updateStatus(id, status) {
  const result = await query(
    `UPDATE reservations
     SET status = $1
     WHERE id = $2
     RETURNING
       id,
       full_name,
       phone,
       reservation_date,
       reservation_time,
       party_size,
       note,
       status,
       created_at`,
    [status, id]
  );
  return mapReservation(result.rows[0]);
}

module.exports = { create, list, updateStatus };

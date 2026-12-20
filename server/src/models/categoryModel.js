const { query } = require('../config/db');

function mapCategory(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    description: row.description || '',
    createdAt: row.created_at
  };
}

async function list() {
  const result = await query(
    `SELECT id, name, description, created_at
     FROM categories
     ORDER BY name ASC`
  );
  return result.rows.map(mapCategory);
}

async function findById(id) {
  const result = await query(
    `SELECT id, name, description, created_at
     FROM categories
     WHERE id = $1`,
    [id]
  );
  return mapCategory(result.rows[0]);
}

async function create({ name, description }) {
  const result = await query(
    `INSERT INTO categories (name, description)
     VALUES ($1, $2)
     RETURNING id, name, description, created_at`,
    [name, description || null]
  );
  return mapCategory(result.rows[0]);
}

async function update(id, { name, description }) {
  const result = await query(
    `UPDATE categories
     SET name = $1, description = $2
     WHERE id = $3
     RETURNING id, name, description, created_at`,
    [name, description || null, id]
  );
  return mapCategory(result.rows[0]);
}

async function remove(id) {
  const result = await query(
    `DELETE FROM categories
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return Boolean(result.rows[0]);
}

module.exports = { list, findById, create, update, remove };

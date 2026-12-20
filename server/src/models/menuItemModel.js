const { query } = require('../config/db');

function mapItem(row) {
  if (!row) return null;
  return {
    id: row.id,
    categoryId: row.category_id,
    category: row.category_name,
    name: row.name,
    description: row.description || '',
    price: Number(row.price),
    imageUrl: row.image_url || '',
    available: Boolean(row.is_available),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

async function list(filters = {}) {
  const where = [];
  const values = [];

  if (filters.categoryId) {
    values.push(Number(filters.categoryId));
    where.push(`m.category_id = $${values.length}`);
  }

  if (filters.available === 'true' || filters.available === true) {
    where.push('m.is_available = TRUE');
  } else if (filters.available === 'false' || filters.available === false) {
    where.push('m.is_available = FALSE');
  }

  if (filters.search) {
    values.push(`%${String(filters.search).trim()}%`);
    where.push(`(LOWER(m.name) LIKE LOWER($${values.length}) OR LOWER(m.description) LIKE LOWER($${values.length}))`);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const result = await query(
    `SELECT
       m.id,
       m.category_id,
       c.name AS category_name,
       m.name,
       m.description,
       m.price,
       m.image_url,
       m.is_available,
       m.created_at,
       m.updated_at
     FROM menu_items m
     JOIN categories c ON c.id = m.category_id
     ${whereSql}
     ORDER BY c.name ASC, m.name ASC`,
    values
  );

  return result.rows.map(mapItem);
}

async function findById(id) {
  const result = await query(
    `SELECT
       m.id,
       m.category_id,
       c.name AS category_name,
       m.name,
       m.description,
       m.price,
       m.image_url,
       m.is_available,
       m.created_at,
       m.updated_at
     FROM menu_items m
     JOIN categories c ON c.id = m.category_id
     WHERE m.id = $1`,
    [id]
  );
  return mapItem(result.rows[0]);
}

async function create(item) {
  const result = await query(
    `INSERT INTO menu_items
       (category_id, name, description, price, image_url, is_available)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, category_id, name, description, price, image_url, is_available, created_at, updated_at`,
    [
      item.categoryId ?? item.category_id,
      item.name,
      item.description || null,
      item.price,
      item.imageUrl ?? item.image_url ?? null,
      item.available ?? item.is_available ?? true
    ]
  );
  return mapItem({ ...result.rows[0], category_name: null });
}

async function update(id, item) {
  const result = await query(
    `UPDATE menu_items
     SET category_id = $1,
         name = $2,
         description = $3,
         price = $4,
         image_url = $5,
         is_available = $6,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $7
     RETURNING id, category_id, name, description, price, image_url, is_available, created_at, updated_at`,
    [
      item.categoryId ?? item.category_id,
      item.name,
      item.description || null,
      item.price,
      item.imageUrl ?? item.image_url ?? null,
      item.available ?? item.is_available ?? true,
      id
    ]
  );
  return mapItem({ ...result.rows[0], category_name: null });
}

async function remove(id) {
  const result = await query(
    `DELETE FROM menu_items
     WHERE id = $1
     RETURNING id`,
    [id]
  );
  return Boolean(result.rows[0]);
}

module.exports = { list, findById, create, update, remove };

const { query } = require('../config/db');

async function getDashboardStats() {
  const result = await query(
    `SELECT
       (SELECT COUNT(*)::int FROM inquiries WHERE status = 'new') AS new_inquiries,
       (SELECT COUNT(*)::int FROM reservations WHERE status = 'pending') AS pending_reservations,
       (SELECT COUNT(*)::int FROM menu_items) AS menu_items,
       (SELECT COUNT(*)::int FROM menu_items WHERE is_available = TRUE) AS available_items,
       (SELECT COUNT(*)::int FROM inquiries) AS total_inquiries,
       (SELECT COUNT(*)::int FROM reservations) AS total_reservations`
  );

  const row = result.rows[0];
  return {
    newInquiries: row.new_inquiries,
    pendingReservations: row.pending_reservations,
    menuItems: row.menu_items,
    availableItems: row.available_items,
    totalInquiries: row.total_inquiries,
    totalReservations: row.total_reservations
  };
}

module.exports = { getDashboardStats };

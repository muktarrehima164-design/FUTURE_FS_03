const { testConnection } = require('../config/db');
const { sendSuccess } = require('../utils/http');
const asyncHandler = require('../utils/asyncHandler');

async function getHealth(req, res) {
  let database = 'connected';
  try {
    await testConnection();
  } catch (error) {
    database = 'unavailable';
  }

  return sendSuccess(res, 200, 'Teqwa API is healthy.', {
    uptime: process.uptime(),
    database,
    timestamp: new Date().toISOString()
  });
}

module.exports = { getHealth: asyncHandler(getHealth) };

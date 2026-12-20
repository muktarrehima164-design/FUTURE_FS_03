const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const adminModel = require('../models/adminModel');
const statsModel = require('../models/statsModel');
const env = require('../config/env');
const { sendSuccess, sendError } = require('../utils/http');
const asyncHandler = require('../utils/asyncHandler');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const loginAdmin = asyncHandler(async (req, res) => {
  const email = String(req.body?.email || '').trim();
  const password = String(req.body?.password || '');

  if (!email || !password || !emailRegex.test(email)) {
    return sendError(res, 400, 'Valid email and password are required.');
  }

  const admin = await adminModel.findByEmail(email);
  if (!admin) {
    return sendError(res, 401, 'Invalid email or password.');
  }

  const passwordMatches = await bcrypt.compare(password, admin.password_hash);
  if (!passwordMatches) {
    return sendError(res, 401, 'Invalid email or password.');
  }

  const token = jwt.sign(
    { id: admin.id, name: admin.name, email: admin.email },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );

  return sendSuccess(res, 200, 'Login successful.', {
    token,
    admin: { id: admin.id, name: admin.name, email: admin.email }
  });
});

const getMe = asyncHandler(async (req, res) => {
  return sendSuccess(res, 200, 'Admin authenticated.', req.admin);
});

const getStats = asyncHandler(async (req, res) => {
  const stats = await statsModel.getDashboardStats();
  return sendSuccess(res, 200, 'Dashboard statistics retrieved.', stats);
});

module.exports = { loginAdmin, getMe, getStats };

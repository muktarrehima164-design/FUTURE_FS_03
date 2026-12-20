const express = require('express');
const rateLimit = require('express-rate-limit');
const authLimiterConfig = require('../middleware/authLimiter');
const healthRoutes = require('./healthRoutes');
const menuRoutes = require('./menuRoutes');
const categoryRoutes = require('./categoryRoutes');
const inquiryRoutes = require('./inquiryRoutes');
const reservationRoutes = require('./reservationRoutes');
const adminRoutes = require('./adminRoutes');

const router = express.Router();

const authLimiter = rateLimit({
  ...authLimiterConfig,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again later.'
  }
});

const formLimiter = rateLimit({
  ...authLimiterConfig,
  message: {
    success: false,
    message: 'Too many submissions. Please try again later.'
  }
});

router.use('/health', healthRoutes);
router.use('/menu-items', menuRoutes);
router.use('/categories', categoryRoutes);
router.use('/inquiries', formLimiter, inquiryRoutes);
router.use('/reservations', formLimiter, reservationRoutes);
router.use('/admin', authLimiter, adminRoutes);

module.exports = router;

const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const { loginAdmin, getMe, getStats } = require('../controllers/adminController');
const categoryController = require('../controllers/categoryController');
const menuController = require('../controllers/menuController');
const { listInquiries, updateInquiryStatus } = require('../controllers/inquiryController');
const {
  listReservations,
  updateReservationStatus
} = require('../controllers/reservationController');

const router = express.Router();

// Public admin login.
router.post('/login', loginAdmin);

// All routes below require a valid JWT.
router.use(requireAdmin);

router.get('/me', getMe);
router.get('/stats', getStats);

// Category management.
router.get('/categories', categoryController.list);
router.post('/categories', categoryController.create);
router.put('/categories/:id', categoryController.update);
router.delete('/categories/:id', categoryController.remove);

// Menu item management.
router.get('/menu-items', menuController.list);
router.post('/menu-items', menuController.create);
router.put('/menu-items/:id', menuController.update);
router.delete('/menu-items/:id', menuController.remove);

// Customer request management.
router.get('/inquiries', listInquiries);
router.patch('/inquiries/:id/status', updateInquiryStatus);

router.get('/reservations', listReservations);
router.patch('/reservations/:id/status', updateReservationStatus);

module.exports = router;

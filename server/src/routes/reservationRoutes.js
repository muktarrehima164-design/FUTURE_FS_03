const express = require('express');
const { createReservation } = require('../controllers/reservationController');

const router = express.Router();

// Public reservation request endpoint.
router.post('/', createReservation);

module.exports = router;

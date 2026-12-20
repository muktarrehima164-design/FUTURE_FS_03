const reservationModel = require('../models/reservationModel');
const { validateReservation } = require('../validators/reservationValidator');
const { sendSuccess, sendError } = require('../utils/http');
const asyncHandler = require('../utils/asyncHandler');

const createReservation = asyncHandler(async (req, res) => {
  const result = validateReservation(req.body);
  if (!result.isValid) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: result.errors
    });
  }

  const reservation = await reservationModel.create({
    fullName: String(req.body.fullName).trim(),
    phone: String(req.body.phone).trim(),
    date: req.body.date,
    time: req.body.time,
    partySize: Number(req.body.partySize),
    note: req.body.note ? String(req.body.note).trim() : ''
  });

  return sendSuccess(res, 201, 'Reservation request submitted successfully.', reservation);
});

const listReservations = asyncHandler(async (req, res) => {
  const reservations = await reservationModel.list(req.query.limit);
  return sendSuccess(res, 200, 'Reservations retrieved.', reservations);
});

const updateReservationStatus = asyncHandler(async (req, res) => {
  const allowed = ['pending', 'confirmed', 'cancelled'];
  const status = String(req.body.status || '').toLowerCase();

  if (!allowed.includes(status)) {
    return sendError(res, 400, `Status must be one of: ${allowed.join(', ')}.`);
  }

  const reservation = await reservationModel.updateStatus(req.params.id, status);
  if (!reservation) return sendError(res, 404, 'Reservation not found.');
  return sendSuccess(res, 200, 'Reservation status updated.', reservation);
});

module.exports = { createReservation, listReservations, updateReservationStatus };

const {
  validateRequiredString,
  validatePhone,
  hasErrors,
  isBlank
} = require('./validate');

function validateDate(value) {
  if (isBlank(value)) return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime());
}

function validateTime(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(value || ''));
}

function validateReservation(payload = {}) {
  const errors = {};

  validateRequiredString(payload.fullName, 'fullName', errors, { minLength: 2, maxLength: 120 });
  validatePhone(payload.phone, 'phone', errors);

  if (!validateDate(payload.date)) errors.date = 'Please provide a valid date.';
  if (!validateTime(payload.time)) errors.time = 'Please provide a valid time in HH:mm format.';

  const partySize = Number(payload.partySize);
  if (!Number.isInteger(partySize) || partySize < 1 || partySize > 30) {
    errors.partySize = 'Party size must be a whole number between 1 and 30.';
  }

  if (!isBlank(payload.note) && String(payload.note).trim().length > 1000) {
    errors.note = 'Note must be at most 1000 characters.';
  }

  return { errors, isValid: !hasErrors(errors) };
}

module.exports = { validateReservation };

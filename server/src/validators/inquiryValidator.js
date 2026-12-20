const {
  validateRequiredString,
  validatePhone,
  hasErrors
} = require('./validate');

function validateInquiry(payload = {}) {
  const errors = {};

  validateRequiredString(payload.fullName, 'fullName', errors, { minLength: 2, maxLength: 120 });
  validatePhone(payload.phone, 'phone', errors);
  validateRequiredString(payload.message, 'message', errors, { minLength: 10, maxLength: 2000 });

  return { errors, isValid: !hasErrors(errors) };
}

module.exports = { validateInquiry };

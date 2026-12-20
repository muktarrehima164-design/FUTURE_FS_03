const {
  validateRequiredString,
  hasErrors,
  isBlank
} = require('./validate');

function validateCategory(payload = {}) {
  const errors = {};

  validateRequiredString(payload.name, 'name', errors, { minLength: 2, maxLength: 100 });

  if (!isBlank(payload.description) && String(payload.description).trim().length > 500) {
    errors.description = 'Description must be at most 500 characters.';
  }

  return { errors, isValid: !hasErrors(errors) };
}

module.exports = { validateCategory };

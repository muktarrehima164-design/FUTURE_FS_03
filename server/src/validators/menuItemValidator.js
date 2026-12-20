const {
  validateRequiredString,
  hasErrors,
  isBlank
} = require('./validate');

function validateMenuItem(payload = {}) {
  const errors = {};

  validateRequiredString(payload.name, 'name', errors, { minLength: 2, maxLength: 150 });

  if (!isBlank(payload.description) && String(payload.description).trim().length > 1000) {
    errors.description = 'Description must be at most 1000 characters.';
  }

  const price = Number(payload.price);
  if (!Number.isFinite(price) || price < 0) {
    errors.price = 'Price must be a non-negative number.';
  }

  const categoryId = Number(payload.categoryId ?? payload.category_id);
  if (!Number.isInteger(categoryId) || categoryId < 1) {
    errors.categoryId = 'A valid categoryId is required.';
  }

  if (payload.is_available !== undefined && typeof payload.is_available !== 'boolean') {
    errors.is_available = 'is_available must be true or false.';
  }

  return { errors, isValid: !hasErrors(errors) };
}

module.exports = { validateMenuItem };

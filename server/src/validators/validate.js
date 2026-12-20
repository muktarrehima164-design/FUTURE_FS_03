// Reusable server-side validation helpers.
// Why: keeping validation rules together prevents inconsistent checks across controllers.

function isBlank(value) {
  return value === undefined || value === null || String(value).trim() === '';
}

function isPhoneLike(value) {
  // Allows common international/local formats: +251707157322, 0707157322, +251 70 715 7322.
  const cleaned = String(value).replace(/[\s\-()]/g, '');
  return /^\+?[0-9]{9,15}$/.test(cleaned);
}

function validateRequiredString(value, fieldName, errors, options = {}) {
  const { minLength = 1, maxLength = 500 } = options;

  if (isBlank(value)) {
    errors[fieldName] = `${fieldName} is required.`;
    return;
  }

  const text = String(value).trim();
  if (text.length < minLength) {
    errors[fieldName] = `${fieldName} must be at least ${minLength} characters.`;
  } else if (text.length > maxLength) {
    errors[fieldName] = `${fieldName} must be at most ${maxLength} characters.`;
  }
}

function validatePhone(value, fieldName, errors) {
  if (isBlank(value)) {
    errors[fieldName] = `${fieldName} is required.`;
    return;
  }

  if (!isPhoneLike(value)) {
    errors[fieldName] = 'Please enter a valid phone number.';
  }
}

function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}

module.exports = {
  isBlank,
  isPhoneLike,
  validateRequiredString,
  validatePhone,
  hasErrors
};

// Turns validator results into a consistent HTTP 400 response.
function validationResult(req, res, next, result) {
  if (!result.isValid) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: result.errors
    });
  }

  return next();
}

module.exports = { validationResult };

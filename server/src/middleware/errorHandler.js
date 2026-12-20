// Central error handler.
// Why: consistent error responses make debugging and frontend handling easier.
function errorHandler(err, req, res, next) {
  console.error('API error:', err.message);

  // PostgreSQL unique constraint violation.
  if (err.code === '23505') {
    return res.status(409).json({
      success: false,
      message: 'A record with this value already exists.'
    });
  }

  // PostgreSQL foreign key violation.
  if (err.code === '23503') {
    return res.status(400).json({
      success: false,
      message: 'Related record does not exist.'
    });
  }

  // PostgreSQL invalid text representation.
  if (err.code === '22P02') {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID or value format.'
    });
  }

  const statusCode = Number(err.statusCode) || 500;
  const message = statusCode === 500 ? 'Internal server error.' : err.message;

  res.status(statusCode).json({
    success: false,
    message
  });
}

module.exports = errorHandler;

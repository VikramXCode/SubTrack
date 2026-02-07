/**
 * Centralized error handler middleware.
 */
const errorHandler = (err, _req, res, _next) => {
  console.error('Error:', err.message);

  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }

  if (err.code === 'P2002') {
    const field = err.meta?.target?.[0] || 'field';
    return res.status(409).json({ error: `A record with this ${field} already exists` });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({ error: 'Record not found' });
  }

  const status = err.statusCode || 500;
  const message = err.statusCode ? err.message : 'Internal server error';

  res.status(status).json({ error: message });
};

/**
 * 404 handler for unknown routes.
 */
const notFoundHandler = (_req, res) => {
  res.status(404).json({ error: 'Route not found' });
};

module.exports = { errorHandler, notFoundHandler };

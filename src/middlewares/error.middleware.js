export const errorHandler = (err, req, res, next) => {
  console.error('[Error Handler]:', err.stack);

  if (err.name === 'ZodError') {
    return res.status(400).json({ error: 'Validation Error', details: err.errors });
  }

  // SQLite Constraint Error
  if (err.name === 'SqliteError') {
    return res.status(400).json({ error: 'Database Constraint Error', message: err.message });
  }

  // Fallback to internal server error
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message || 'Something went wrong',
  });
};

// Central error handler. Express recognizes this as an error
// middleware because it has exactly 4 parameters.
const errorHandler = (err, req, res, next) => {
  console.error(err.stack)

  const statusCode = err.statusCode || 500
  res.status(statusCode).json({
    success: false,
    error: err.message || 'Internal Server Error',
  })
}

// 404 handler for unmatched routes
const notFound = (req, res, next) => {
  res.status(404).json({ success: false, error: `Route not found: ${req.originalUrl}` })
}

module.exports = { errorHandler, notFound }

// Wraps a controller so any thrown error is passed to next(err)
// instead of crashing the server.
const catchErrors = (fn) => (req, res, next) => {
  try {
    fn(req, res, next)
  } catch (err) {
    next(err)
  }
}

module.exports = catchErrors

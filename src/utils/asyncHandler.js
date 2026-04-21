/**
 * Wraps async route handlers so errors propagate to global error middleware.
 * @param {function} fn (req, res, next) => Promise
 */
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = { asyncHandler };

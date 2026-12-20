/**
 * Async Handler Middleware
 * Wraps async route handlers to pass errors to Express error handler
 * Usage: const myHandler = asyncHandler(async (req, res) => { ... });
 */
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
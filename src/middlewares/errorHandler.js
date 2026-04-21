const { errorResponse } = require('../utils/apiResponse');

// Prisma error codes
const PRISMA_NOT_FOUND = 'P2025';
const PRISMA_UNIQUE = 'P2002';

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.isOperational && err.statusCode) {
    return errorResponse(res, err.statusCode, err.message, err.detailMessage ?? null);
  }

  if (err.code === PRISMA_NOT_FOUND) {
    return errorResponse(res, 404, 'Record not found', err.meta?.cause ?? null);
  }

  if (err.code === PRISMA_UNIQUE) {
    return errorResponse(
      res,
      409,
      'Duplicate value violates unique constraint',
      err.meta?.target ? JSON.stringify(err.meta.target) : null
    );
  }

  const status = err.statusCode || err.status || 500;
  const message = err.message || 'Internal server error';
  const detail = err.detailMessage ?? (process.env.NODE_ENV === 'development' ? err.stack : null);

  if (status >= 500) {
    console.error(err);
  }

  return errorResponse(res, status, message, detail);
}

function notFoundHandler(req, res) {
  return errorResponse(res, 404, `Route not found: ${req.method} ${req.originalUrl}`, null);
}

module.exports = { errorHandler, notFoundHandler };

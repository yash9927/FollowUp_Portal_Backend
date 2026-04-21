const jwt = require('jsonwebtoken');
const { errorResponse } = require('../utils/apiResponse');

function getJwtSecret() {
  return process.env.JWT_SECRET || 'dev-secret-change-in-production';
}

/**
 * When true: CRM routes do not require Bearer JWT.
 * - Explicit SKIP_AUTH=true / 1 / yes → skip
 * - Explicit SKIP_AUTH=false / 0 / no → require JWT
 * - If unset: skip in non-production (local dev works without .env); require in production
 */
function shouldSkipAuth() {
  const raw = process.env.SKIP_AUTH;
  if (raw !== undefined && String(raw).trim() !== '') {
    const lower = String(raw).toLowerCase();
    if (['false', '0', 'no'].includes(lower)) return false;
    if (['true', '1', 'yes'].includes(lower)) return true;
  }
  return process.env.NODE_ENV !== 'production';
}

/**
 * Requires Bearer JWT unless shouldSkipAuth().
 */
function authenticate(req, res, next) {
  if (shouldSkipAuth()) {
    req.userId = null;
    return next();
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return errorResponse(res, 401, 'Authentication required', null);
  }

  const token = authHeader.slice(7);
  try {
    const payload = jwt.verify(token, getJwtSecret());
    req.userId = payload.userId;
    next();
  } catch {
    return errorResponse(res, 401, 'Invalid or expired token', null);
  }
}

module.exports = { authenticate, getJwtSecret, shouldSkipAuth };

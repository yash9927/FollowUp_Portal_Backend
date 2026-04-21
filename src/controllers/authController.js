const authService = require('../services/authService');
const { crmSingle } = require('../utils/crmResponse');
const { asyncHandler } = require('../utils/asyncHandler');
const { shouldSkipAuth } = require('../middlewares/authenticate');

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    const { errorResponse } = require('../utils/apiResponse');
    return errorResponse(res, 400, 'name, email and password are required', null);
  }
  const out = await authService.register({ name, email, password });
  return crmSingle(res, { accessToken: out.token, token: out.token, user: out.user }, {
    statusCode: 201,
    message: 'Registered successfully',
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    const { errorResponse } = require('../utils/apiResponse');
    return errorResponse(res, 400, 'email and password are required', null);
  }
  const out = await authService.login({ email, password });
  return crmSingle(res, { accessToken: out.token, token: out.token, user: out.user }, {
    message: 'Login successful',
  });
});

exports.me = asyncHandler(async (req, res) => {
  if (shouldSkipAuth()) {
    return crmSingle(
      res,
      { user: { id: 0, name: 'Dev User', email: 'dev@local.test' } },
      { message: 'Success (SKIP_AUTH)' }
    );
  }
  if (req.userId == null) {
    const { errorResponse } = require('../utils/apiResponse');
    return errorResponse(res, 401, 'Authentication required', null);
  }
  const user = await authService.me(req.userId);
  return crmSingle(res, { user }, { message: 'Success' });
});

const analyticsService = require('../services/analyticsService');
const { crmSingle } = require('../utils/crmResponse');
const { asyncHandler } = require('../utils/asyncHandler');

exports.full = asyncHandler(async (req, res) => {
  const data = await analyticsService.getFull(req);
  return crmSingle(res, data);
});

const dashboardService = require('../services/dashboardService');
const { crmSingle } = require('../utils/crmResponse');
const { asyncHandler } = require('../utils/asyncHandler');

exports.stats = asyncHandler(async (req, res) => {
  const data = await dashboardService.getStats();
  return crmSingle(res, data);
});

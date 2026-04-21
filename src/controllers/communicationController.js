const communicationService = require('../services/communicationService');
const { crmList, crmSingle } = require('../utils/crmResponse');
const { asyncHandler } = require('../utils/asyncHandler');

exports.list = asyncHandler(async (req, res) => {
  const listData = await communicationService.list();
  return crmList(res, listData, []);
});

exports.log = asyncHandler(async (req, res) => {
  const row = await communicationService.create(req.body);
  return crmSingle(res, row, { statusCode: 201, message: 'Communication logged' });
});

exports.byCustomer = asyncHandler(async (req, res) => {
  const listData = await communicationService.listByCustomer(req.params.customerId);
  return crmList(res, listData, []);
});

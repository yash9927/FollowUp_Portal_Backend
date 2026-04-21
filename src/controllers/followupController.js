const followupService = require('../services/followupService');
const { crmList, crmSingle } = require('../utils/crmResponse');
const { asyncHandler } = require('../utils/asyncHandler');
const { successResponse } = require('../utils/apiResponse');

exports.list = asyncHandler(async (req, res) => {
  const listData = await followupService.list();
  return crmList(res, listData, []);
});

exports.getById = asyncHandler(async (req, res) => {
  const row = await followupService.getById(req.params.id);
  return crmSingle(res, row);
});

exports.create = asyncHandler(async (req, res) => {
  const row = await followupService.create(req.body);
  return crmSingle(res, row, { statusCode: 201, message: 'Follow-up created' });
});

exports.update = asyncHandler(async (req, res) => {
  const row = await followupService.update(req.params.id, req.body);
  return crmSingle(res, row, { message: 'Follow-up updated' });
});

exports.complete = asyncHandler(async (req, res) => {
  const row = await followupService.complete(req.params.id);
  return crmSingle(res, row, { message: 'Follow-up completed' });
});

exports.remove = asyncHandler(async (req, res) => {
  await followupService.remove(req.params.id);
  return successResponse(res, {
    message: 'Follow-up deleted',
    data: {
      headers: [],
      identityCol: [],
      listData: [],
      pagination: [],
    },
  });
});

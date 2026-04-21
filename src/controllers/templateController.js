const templateService = require('../services/templateService');
const { crmList, crmSingle } = require('../utils/crmResponse');
const { asyncHandler } = require('../utils/asyncHandler');
const { successResponse } = require('../utils/apiResponse');

exports.list = asyncHandler(async (req, res) => {
  const listData = await templateService.list();
  return crmList(res, listData, []);
});

exports.getById = asyncHandler(async (req, res) => {
  const row = await templateService.getById(req.params.id);
  return crmSingle(res, row);
});

exports.create = asyncHandler(async (req, res) => {
  const row = await templateService.create(req.body);
  return crmSingle(res, row, { statusCode: 201, message: 'Template created' });
});

exports.update = asyncHandler(async (req, res) => {
  const row = await templateService.update(req.params.id, req.body);
  return crmSingle(res, row, { message: 'Template updated' });
});

exports.remove = asyncHandler(async (req, res) => {
  await templateService.remove(req.params.id);
  return successResponse(res, {
    message: 'Template deleted',
    data: {
      headers: [],
      identityCol: [],
      listData: [],
      pagination: [],
    },
  });
});

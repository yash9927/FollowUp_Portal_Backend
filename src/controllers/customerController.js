const customerService = require('../services/customerService');
const { crmList, crmSingle } = require('../utils/crmResponse');
const { asyncHandler } = require('../utils/asyncHandler');
const { successResponse } = require('../utils/apiResponse');

exports.list = asyncHandler(async (req, res) => {
  const { listData, pagination } = await customerService.list(req.query);
  return crmList(res, listData, pagination);
});

exports.search = asyncHandler(async (req, res) => {
  const { listData, pagination } = await customerService.list(req.query);
  return crmList(res, listData, pagination);
});

exports.getById = asyncHandler(async (req, res) => {
  const row = await customerService.getById(req.params.id);
  return crmSingle(res, row);
});

exports.create = asyncHandler(async (req, res) => {
  const row = await customerService.create(req.body);
  return crmSingle(res, row, { statusCode: 201, message: 'Customer created' });
});

exports.update = asyncHandler(async (req, res) => {
  const row = await customerService.update(req.params.id, req.body);
  return crmSingle(res, row, { message: 'Customer updated' });
});

exports.remove = asyncHandler(async (req, res) => {
  await customerService.remove(req.params.id);
  return successResponse(res, {
    message: 'Customer deleted',
    data: {
      headers: [],
      identityCol: [],
      listData: [],
      pagination: [],
    },
  });
});

const employeeService = require('../services/employeeService');
const { successResponse } = require('../utils/apiResponse');
const { asyncHandler } = require('../utils/asyncHandler');

exports.list = asyncHandler(async (req, res) => {
  const data = await employeeService.list(res.locals.validatedQuery);
  return successResponse(res, {
    message: 'Success',
    data,
  });
});

exports.getById = asyncHandler(async (req, res) => {
  const { id } = res.locals.validatedParams;
  const data = await employeeService.getById(id);
  return successResponse(res, {
    message: 'Success',
    data,
  });
});

exports.create = asyncHandler(async (req, res) => {
  const data = await employeeService.create(res.locals.validatedBody);
  return successResponse(res, {
    statusCode: 201,
    message: 'Employee created successfully',
    data,
  });
});

exports.update = asyncHandler(async (req, res) => {
  const { id } = res.locals.validatedParams;
  const data = await employeeService.update(id, res.locals.validatedBody);
  return successResponse(res, {
    message: 'Employee updated successfully',
    data,
  });
});

exports.remove = asyncHandler(async (req, res) => {
  const { id } = res.locals.validatedParams;
  const data = await employeeService.remove(id);
  return successResponse(res, {
    message: 'Employee deleted successfully',
    data,
  });
});

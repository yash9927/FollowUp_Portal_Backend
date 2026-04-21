const { successResponse } = require('./apiResponse');
const { buildPaginationMeta } = require('./pagination');

function crmList(res, listData, paginationRows, message = 'Success') {
  return successResponse(res, {
    message,
    data: {
      headers: [],
      identityCol: [],
      listData,
      pagination: paginationRows,
    },
  });
}

function crmSingle(res, row, options = {}) {
  const { statusCode = 200, message = 'Success' } = options;
  return successResponse(res, {
    statusCode,
    message,
    data: {
      headers: [],
      identityCol: [],
      listData: row == null ? [] : [row],
      pagination: [],
    },
  });
}

module.exports = { crmList, crmSingle, buildPaginationMeta };

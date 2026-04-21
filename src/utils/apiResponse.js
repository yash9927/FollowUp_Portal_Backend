/**
 * Standard envelope for all API responses (success and error).
 */

function buildEmptyData() {
  return {
    headers: [],
    identityCol: [],
    listData: [],
    pagination: [],
  };
}

/**
 * @param {import('express').Response} res
 * @param {object} options
 * @param {number} [options.statusCode=200]
 * @param {string} [options.message='Success']
 * @param {string|null} [options.detailMessage=null]
 * @param {object} [options.data] — partial override for data block
 */
function successResponse(res, options = {}) {
  const {
    statusCode = 200,
    message = 'Success',
    detailMessage = null,
    data = {},
  } = options;

  const base = buildEmptyData();
  const payload = {
    result: true,
    message,
    detailMessage,
    data: {
      headers: data.headers !== undefined ? data.headers : base.headers,
      identityCol: data.identityCol !== undefined ? data.identityCol : base.identityCol,
      listData: data.listData !== undefined ? data.listData : base.listData,
      pagination: data.pagination !== undefined ? data.pagination : base.pagination,
    },
  };

  return res.status(statusCode).json(payload);
}

/**
 * @param {import('express').Response} res
 * @param {number} statusCode HTTP status
 * @param {string} message
 * @param {string|null} [detailMessage=null]
 */
function errorResponse(res, statusCode, message, detailMessage = null) {
  return res.status(statusCode).json({
    result: false,
    message,
    detailMessage,
    data: buildEmptyData(),
  });
}

module.exports = {
  successResponse,
  errorResponse,
  buildEmptyData,
};

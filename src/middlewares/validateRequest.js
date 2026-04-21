const { errorResponse } = require('../utils/apiResponse');

/**
 * Validates req against a Zod schema.
 * @param {'body'|'query'|'params'} source
 * @param {import('zod').ZodTypeAny} schema
 * @param {string} [localsKey='validated'] res.locals key to store parsed data
 */
function validateRequest(source, schema, localsKey = 'validated') {
  return (req, res, next) => {
    const raw = source === 'body' ? req.body : source === 'query' ? req.query : req.params;
    const parsed = schema.safeParse(raw);

    if (!parsed.success) {
      const detail = parsed.error.flatten();
      return errorResponse(
        res,
        400,
        'Validation failed',
        JSON.stringify(detail)
      );
    }

    res.locals[localsKey] = parsed.data;
    next();
  };
}

module.exports = { validateRequest };

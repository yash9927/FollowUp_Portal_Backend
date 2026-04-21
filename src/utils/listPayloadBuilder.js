const { formatDisplayDateTime } = require('./dateFormat');

/**
 * @param {object} moduleConfig — headers, fieldMap, dateFields
 * @param {object[]} rows — plain objects (e.g. Prisma results)
 */
function mapRowsToListData(moduleConfig, rows) {
  const { headers, fieldMap, dateFields = [] } = moduleConfig;
  const dateSet = new Set(dateFields);

  return rows.map((row) => {
    const out = {};
    for (const col of headers) {
      const apiField = col.field;
      const prismaKey = fieldMap[apiField];
      const raw = prismaKey != null ? row[prismaKey] : undefined;

      if (dateSet.has(apiField) && raw != null) {
        out[apiField] = formatDisplayDateTime(raw);
      } else if (typeof raw === 'boolean') {
        out[apiField] = raw;
      } else {
        out[apiField] = raw ?? null;
      }
    }
    return out;
  });
}

module.exports = { mapRowsToListData };

/**
 * @param {number} pageIndex 1-based page index
 * @param {number} pageSize
 * @param {number} totalRecords
 * @returns {[{ PageSize: number, PageIndex: number, TotalRecords: number, TotalPages: number }]}
 */
function buildPaginationMeta(pageIndex, pageSize, totalRecords) {
  const safeSize = Math.max(1, Number(pageSize) || 10);
  const safeIndex = Math.max(1, Number(pageIndex) || 1);
  const total = Math.max(0, Number(totalRecords) || 0);
  const totalPages = total === 0 ? 0 : Math.ceil(total / safeSize);

  return [
    {
      PageSize: safeSize,
      PageIndex: safeIndex,
      TotalRecords: total,
      TotalPages: totalPages,
    },
  ];
}

/**
 * @param {number} pageIndex 1-based
 * @param {number} pageSize
 * @returns {{ skip: number, take: number, pageIndex: number, pageSize: number }}
 */
function getSkipTake(pageIndex, pageSize) {
  const safeSize = Math.max(1, Number(pageSize) || 10);
  const safeIndex = Math.max(1, Number(pageIndex) || 1);
  const skip = (safeIndex - 1) * safeSize;
  return { skip, take: safeSize, pageIndex: safeIndex, pageSize: safeSize };
}

module.exports = { buildPaginationMeta, getSkipTake };

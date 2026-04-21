const employeeRepository = require('../repositories/employeeRepository');
const employeeModuleConfig = require('../config/employeeModuleConfig');
const { mapRowsToListData } = require('../utils/listPayloadBuilder');
const { buildPaginationMeta, getSkipTake } = require('../utils/pagination');
const { AppError } = require('../utils/AppError');

class EmployeeService {
  buildWhere(filters) {
    const parts = [];

    if (filters.department) {
      parts.push({
        department: { equals: filters.department, mode: 'insensitive' },
      });
    }

    if (filters.isActive === 'true') parts.push({ isActive: true });
    if (filters.isActive === 'false') parts.push({ isActive: false });

    if (filters.search) {
      const s = filters.search;
      parts.push({
        OR: [
          { employeeCode: { contains: s, mode: 'insensitive' } },
          { firstName: { contains: s, mode: 'insensitive' } },
          { lastName: { contains: s, mode: 'insensitive' } },
          { email: { contains: s, mode: 'insensitive' } },
        ],
      });
    }

    if (parts.length === 0) return {};
    if (parts.length === 1) return parts[0];
    return { AND: parts };
  }

  async list(query) {
    const { pageIndex, pageSize, search, department, isActive } = query;
    const where = this.buildWhere({ search, department, isActive });
    const page = getSkipTake(pageIndex, pageSize);
    const { totalRecords, rows } = await employeeRepository.findMany(where, {
      skip: page.skip,
      take: page.take,
    });

    const listData = mapRowsToListData(employeeModuleConfig, rows);
    const pagination = buildPaginationMeta(page.pageIndex, page.pageSize, totalRecords);

    return {
      headers: employeeModuleConfig.headers,
      identityCol: employeeModuleConfig.identityCol,
      listData,
      pagination,
    };
  }

  async getById(id) {
    const row = await employeeRepository.findById(id);
    if (!row) {
      throw new AppError('Employee not found', 404, null);
    }
    const listData = mapRowsToListData(employeeModuleConfig, [row]);
    return {
      headers: employeeModuleConfig.headers,
      identityCol: employeeModuleConfig.identityCol,
      listData,
      pagination: [],
    };
  }

  async create(body) {
    const row = await employeeRepository.create({
      employeeCode: body.employeeCode,
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      department: body.department ?? null,
      isActive: body.isActive !== undefined ? body.isActive : true,
    });
    const listData = mapRowsToListData(employeeModuleConfig, [row]);
    return {
      headers: employeeModuleConfig.headers,
      identityCol: employeeModuleConfig.identityCol,
      listData,
      pagination: [],
    };
  }

  async update(id, body) {
    await this.getById(id);
    const row = await employeeRepository.update(id, {
      ...(body.employeeCode !== undefined && { employeeCode: body.employeeCode }),
      ...(body.firstName !== undefined && { firstName: body.firstName }),
      ...(body.lastName !== undefined && { lastName: body.lastName }),
      ...(body.email !== undefined && { email: body.email }),
      ...(body.department !== undefined && { department: body.department }),
      ...(body.isActive !== undefined && { isActive: body.isActive }),
    });
    const listData = mapRowsToListData(employeeModuleConfig, [row]);
    return {
      headers: employeeModuleConfig.headers,
      identityCol: employeeModuleConfig.identityCol,
      listData,
      pagination: [],
    };
  }

  async remove(id) {
    await this.getById(id);
    await employeeRepository.delete(id);
    return {
      headers: employeeModuleConfig.headers,
      identityCol: employeeModuleConfig.identityCol,
      listData: [],
      pagination: [],
    };
  }
}

module.exports = new EmployeeService();

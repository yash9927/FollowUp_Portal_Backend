const { prisma } = require('../lib/prisma');

class EmployeeRepository {
  /**
   * @param {object} where Prisma where clause
   * @param {{ skip: number, take: number }} page
   * @param {object} orderBy
   */
  async findMany(where, page, orderBy = { employeeId: 'asc' }) {
    const [totalRecords, rows] = await Promise.all([
      prisma.employee.count({ where }),
      prisma.employee.findMany({
        where,
        skip: page.skip,
        take: page.take,
        orderBy,
      }),
    ]);
    return { totalRecords, rows };
  }

  async findById(employeeId) {
    return prisma.employee.findUnique({
      where: { employeeId: Number(employeeId) },
    });
  }

  async findByEmail(email) {
    return prisma.employee.findUnique({ where: { email } });
  }

  async findByCode(employeeCode) {
    return prisma.employee.findUnique({ where: { employeeCode } });
  }

  async create(data) {
    return prisma.employee.create({ data });
  }

  async update(employeeId, data) {
    return prisma.employee.update({
      where: { employeeId: Number(employeeId) },
      data,
    });
  }

  async delete(employeeId) {
    return prisma.employee.delete({
      where: { employeeId: Number(employeeId) },
    });
  }
}

module.exports = new EmployeeRepository();

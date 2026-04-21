const { prisma } = require('../lib/prisma');
const { serializeCustomer } = require('../utils/serializers');
const { AppError } = require('../utils/AppError');
const { getSkipTake, buildPaginationMeta } = require('../utils/pagination');

class CustomerService {
  buildWhere(filters) {
    const parts = [];
    if (filters.status) parts.push({ status: filters.status });
    if (filters.service) parts.push({ service: filters.service });
    if (filters.search) {
      const s = filters.search;
      parts.push({
        OR: [
          { name: { contains: s, mode: 'insensitive' } },
          { phone: { contains: s, mode: 'insensitive' } },
          { email: { contains: s, mode: 'insensitive' } },
        ],
      });
    }
    if (parts.length === 0) return {};
    if (parts.length === 1) return parts[0];
    return { AND: parts };
  }

  async list(query) {
    const pageIndex = Number(query.pageIndex) || 1;
    const pageSize = Math.min(Number(query.pageSize) || 500, 1000);
    const where = this.buildWhere({
      search: query.search || '',
      status: query.status || '',
      service: query.service || '',
    });
    const { skip, take } = getSkipTake(pageIndex, pageSize);
    const [total, rows] = await Promise.all([
      prisma.customer.count({ where }),
      prisma.customer.findMany({
        where,
        skip,
        take,
        orderBy: { customerId: 'desc' },
      }),
    ]);
    return {
      listData: rows.map(serializeCustomer),
      pagination: buildPaginationMeta(pageIndex, pageSize, total),
    };
  }

  async getById(id) {
    const row = await prisma.customer.findUnique({
      where: { customerId: Number(id) },
    });
    if (!row) throw new AppError('Customer not found', 404, null);
    return serializeCustomer(row);
  }

  async create(body) {
    const row = await prisma.customer.create({
      data: {
        name: body.name,
        phone: body.phone,
        email: body.email || null,
        service: body.service,
        status: body.status || 'lead',
        nextFollowup: body.nextFollowup || null,
        notes: body.notes || null,
      },
    });
    return serializeCustomer(row);
  }

  async update(id, body) {
    await this.getById(id);
    const row = await prisma.customer.update({
      where: { customerId: Number(id) },
      data: {
        ...(body.name !== undefined && { name: body.name }),
        ...(body.phone !== undefined && { phone: body.phone }),
        ...(body.email !== undefined && { email: body.email || null }),
        ...(body.service !== undefined && { service: body.service }),
        ...(body.status !== undefined && { status: body.status }),
        ...(body.nextFollowup !== undefined && { nextFollowup: body.nextFollowup || null }),
        ...(body.notes !== undefined && { notes: body.notes || null }),
      },
    });
    return serializeCustomer(row);
  }

  async remove(id) {
    await this.getById(id);
    await prisma.customer.delete({ where: { customerId: Number(id) } });
    return true;
  }
}

module.exports = new CustomerService();

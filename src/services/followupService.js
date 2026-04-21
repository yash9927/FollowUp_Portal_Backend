const { prisma } = require('../lib/prisma');
const { serializeFollowup } = require('../utils/serializers');
const { AppError } = require('../utils/AppError');

class FollowupService {
  async list() {
    const rows = await prisma.followup.findMany({
      orderBy: [{ followupDate: 'asc' }, { followupTime: 'asc' }],
    });
    return rows.map(serializeFollowup);
  }

  async getById(id) {
    const row = await prisma.followup.findUnique({
      where: { followupId: Number(id) },
    });
    if (!row) throw new AppError('Follow-up not found', 404, null);
    return serializeFollowup(row);
  }

  async create(body) {
    const customer = await prisma.customer.findUnique({
      where: { customerId: Number(body.customerId) },
    });
    if (!customer) throw new AppError('Customer not found', 404, null);

    const customerName =
      body.customerName || customer.name;

    const row = await prisma.followup.create({
      data: {
        customerId: Number(body.customerId),
        customerName,
        followupDate: body.date,
        followupTime: body.time || '12:00',
        type: body.type || 'call',
        priority: body.priority || 'medium',
        status: body.status || 'pending',
        notes: body.notes || null,
      },
    });
    return serializeFollowup(row);
  }

  async update(id, body) {
    await this.getById(id);
    const row = await prisma.followup.update({
      where: { followupId: Number(id) },
      data: {
        ...(body.customerId !== undefined && { customerId: Number(body.customerId) }),
        ...(body.customerName !== undefined && { customerName: body.customerName }),
        ...(body.date !== undefined && { followupDate: body.date }),
        ...(body.time !== undefined && { followupTime: body.time }),
        ...(body.type !== undefined && { type: body.type }),
        ...(body.priority !== undefined && { priority: body.priority }),
        ...(body.status !== undefined && { status: body.status }),
        ...(body.notes !== undefined && { notes: body.notes }),
      },
    });
    return serializeFollowup(row);
  }

  async complete(id) {
    await this.getById(id);
    const row = await prisma.followup.update({
      where: { followupId: Number(id) },
      data: { status: 'completed' },
    });
    return serializeFollowup(row);
  }

  async remove(id) {
    await this.getById(id);
    await prisma.followup.delete({ where: { followupId: Number(id) } });
    return true;
  }
}

module.exports = new FollowupService();

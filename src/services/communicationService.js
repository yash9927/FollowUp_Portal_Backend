const { prisma } = require('../lib/prisma');
const { serializeCommunication } = require('../utils/serializers');
const { AppError } = require('../utils/AppError');

class CommunicationService {
  async list() {
    const rows = await prisma.communication.findMany({
      orderBy: { date: 'desc' },
    });
    return rows.map(serializeCommunication);
  }

  async listByCustomer(customerId) {
    const rows = await prisma.communication.findMany({
      where: { customerId: Number(customerId) },
      orderBy: { date: 'desc' },
    });
    return rows.map(serializeCommunication);
  }

  async create(body) {
    const customer = await prisma.customer.findUnique({
      where: { customerId: Number(body.customerId) },
    });
    if (!customer) throw new AppError('Customer not found', 404, null);

    const row = await prisma.communication.create({
      data: {
        customerId: Number(body.customerId),
        customerName: body.customerName || customer.name,
        type: body.type,
        direction: body.direction || 'outbound',
        date: body.date ? new Date(body.date) : new Date(),
        duration: body.duration || null,
        notes: body.notes || null,
        message: body.message || null,
        subject: body.subject || null,
      },
    });
    return serializeCommunication(row);
  }
}

module.exports = new CommunicationService();

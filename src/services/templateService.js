const { prisma } = require('../lib/prisma');
const { serializeTemplate } = require('../utils/serializers');
const { AppError } = require('../utils/AppError');

class TemplateService {
  async list() {
    const rows = await prisma.template.findMany({ orderBy: { templateId: 'desc' } });
    return rows.map(serializeTemplate);
  }

  async getById(id) {
    const row = await prisma.template.findUnique({
      where: { templateId: Number(id) },
    });
    if (!row) throw new AppError('Template not found', 404, null);
    return serializeTemplate(row);
  }

  async create(body) {
    const row = await prisma.template.create({
      data: {
        name: body.name,
        type: body.type,
        message: body.message,
      },
    });
    return serializeTemplate(row);
  }

  async update(id, body) {
    await this.getById(id);
    const row = await prisma.template.update({
      where: { templateId: Number(id) },
      data: {
        ...(body.name !== undefined && { name: body.name }),
        ...(body.type !== undefined && { type: body.type }),
        ...(body.message !== undefined && { message: body.message }),
      },
    });
    return serializeTemplate(row);
  }

  async remove(id) {
    await this.getById(id);
    await prisma.template.delete({ where: { templateId: Number(id) } });
    return true;
  }
}

module.exports = new TemplateService();

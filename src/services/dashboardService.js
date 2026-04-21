const { prisma } = require('../lib/prisma');

class DashboardService {
  async getStats() {
    const today = new Date().toISOString().split('T')[0];

    const [
      totalCustomers,
      totalLeads,
      totalClosed,
      pendingFollowups,
      todayTasks,
      interested,
      negotiation,
    ] = await Promise.all([
      prisma.customer.count(),
      prisma.customer.count({ where: { status: 'lead' } }),
      prisma.customer.count({ where: { status: 'closed' } }),
      prisma.followup.count({ where: { status: 'pending' } }),
      prisma.followup.count({
        where: { followupDate: today, status: 'pending' },
      }),
      prisma.customer.count({ where: { status: 'interested' } }),
      prisma.customer.count({ where: { status: 'negotiation' } }),
    ]);

    const conversionRate =
      totalCustomers > 0
        ? ((totalClosed / totalCustomers) * 100).toFixed(1)
        : '0';

    const payload = {
      cards: {
        totalCustomers,
        totalLeads,
        totalClosed,
        pendingFollowups,
        todayTasks,
        conversionRate,
      },
      statusDistribution: {
        lead: totalLeads,
        interested,
        negotiation,
        closed: totalClosed,
      },
    };

    return payload;
  }
}

module.exports = new DashboardService();

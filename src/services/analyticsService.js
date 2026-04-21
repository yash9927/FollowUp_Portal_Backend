const { prisma } = require('../lib/prisma');

function parseRange(req) {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) return { customerMatch: {}, followupRange: {} };

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return { customerMatch: {}, followupRange: {} };
  }

  const dayStart = startDate.split('T')[0];
  const dayEnd = endDate.split('T')[0];

  return {
    customerMatch: { createdAt: { gte: start, lte: end } },
    followupRange: { followupDate: { gte: dayStart, lte: dayEnd } },
  };
}

function formatStatusName(id) {
  if (!id) return 'Unknown';
  const s = String(id);
  return s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');
}

function followupQuery(rangeMatch, extra) {
  const hasRange = rangeMatch && Object.keys(rangeMatch).length > 0;
  const hasExtra = extra && Object.keys(extra).length > 0;
  if (!hasRange && !hasExtra) return {};
  if (!hasRange) return extra;
  if (!hasExtra) return rangeMatch;
  return { AND: [rangeMatch, extra] };
}

function monthStart(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), 1);
  x.setHours(0, 0, 0, 0);
  return x;
}

function monthEnd(d) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999);
}

/** Last 6 months: new customers vs closed (by updatedAt) per month */
async function buildConversionTrend() {
  const rows = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const start = monthStart(d);
    const end = monthEnd(d);
    const [leads, conversions] = await Promise.all([
      prisma.customer.count({
        where: { createdAt: { gte: start, lte: end } },
      }),
      prisma.customer.count({
        where: {
          status: 'closed',
          updatedAt: { gte: start, lte: end },
        },
      }),
    ]);
    rows.push({
      month: d.toLocaleString('en', { month: 'short' }),
      leads,
      conversions,
    });
  }
  return rows;
}

/** Last 7 days: completed vs still pending scheduled that day */
async function buildFollowupDailySeries(followupDateMatch) {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const dt = new Date();
    dt.setDate(dt.getDate() - i);
    const dayStr = dt.toISOString().split('T')[0];
    const label = dt.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' });

    const [completed, pending] = await Promise.all([
      prisma.followup.count({
        where: followupQuery(followupDateMatch, {
          followupDate: dayStr,
          status: 'completed',
        }),
      }),
      prisma.followup.count({
        where: followupQuery(followupDateMatch, {
          followupDate: dayStr,
          status: 'pending',
        }),
      }),
    ]);

    const missed = pending;

    days.push({
      day: label,
      completed,
      missed,
    });
  }
  return days;
}

/** Customers grouped by service (proxy for “lead source”) */
async function buildLeadByService(customerMatch) {
  const grouped = await prisma.customer.groupBy({
    by: ['service'],
    where: customerMatch,
    _count: { _all: true },
  });
  const total = grouped.reduce((s, g) => s + g._count._all, 0);
  return grouped.map((g) => ({
    source: g.service || 'Unknown',
    value:
      total > 0 ? Math.round((g._count._all / total) * 100) : 0,
    count: g._count._all,
  }));
}

async function buildInsights(
  followupDateMatch,
  totalCustomers,
  closedDeals,
  overdueFollowups
) {
  const totalFollowups = await prisma.followup.count({
    where: followupQuery(followupDateMatch, {}),
  });
  const avgFollowupsPerCustomer =
    totalCustomers > 0 ? (totalFollowups / totalCustomers).toFixed(1) : '0';

  const conversionPct =
    totalCustomers > 0 ? ((closedDeals / totalCustomers) * 100).toFixed(1) : '0';

  const completedWithTime = await prisma.followup.findMany({
    where: followupQuery(followupDateMatch, { status: 'completed' }),
    select: { followupTime: true },
    take: 500,
  });
  const hourBuckets = {};
  for (const f of completedWithTime) {
    if (!f.followupTime) continue;
    const h = parseInt(String(f.followupTime).split(':')[0], 10);
    if (Number.isNaN(h)) continue;
    hourBuckets[h] = (hourBuckets[h] || 0) + 1;
  }
  let bestTime = '—';
  let maxC = 0;
  for (const [h, c] of Object.entries(hourBuckets)) {
    if (c > maxC) {
      maxC = c;
      const start = `${String(h).padStart(2, '0')}:00`;
      const endH = Math.min(23, Number(h) + 2);
      const end = `${String(endH).padStart(2, '0')}:00`;
      bestTime = `${start} – ${end}`;
    }
  }
  if (maxC === 0 && completedWithTime.length === 0) {
    bestTime = 'Add completed follow-ups to see a pattern';
  }

  const byType = await prisma.followup.groupBy({
    by: ['type'],
    where: followupQuery(followupDateMatch, { status: 'completed' }),
    _count: { _all: true },
  });
  const topType = byType.sort((a, b) => b._count._all - a._count._all)[0];
  const topTypeLabel = topType
    ? `${formatStatusName(topType.type)} (${topType._count._all} completed)`
    : '—';

  return {
    avgFollowupsPerCustomer,
    conversionRateAfterFollowup: `${conversionPct}%`,
    bestTimeForFollowups: bestTime,
    topCompletedChannel: topTypeLabel,
    recommendations: [
      overdueFollowups > 5
        ? 'You have several overdue follow-ups — clear or reschedule them first.'
        : 'Keep scheduling follow-ups within 48 hours of the last touch for better conversion.',
      topType && topType.type === 'whatsapp'
        ? 'WhatsApp is your strongest channel by volume — keep templates ready.'
        : 'Try WhatsApp for faster responses when phone calls go unanswered.',
      'Review high-priority tasks on the Follow-ups page each morning.',
    ],
  };
}

class AnalyticsService {
  async getFull(req) {
    const today = new Date().toISOString().split('T')[0];
    const { customerMatch, followupRange: followupDateMatch } = parseRange(req);

    const totalCustomers = await prisma.customer.count({ where: customerMatch });
    const activeLeads = await prisma.customer.count({
      where: { ...customerMatch, status: { in: ['lead', 'interested'] } },
    });
    const closedDeals = await prisma.customer.count({
      where: { ...customerMatch, status: 'closed' },
    });

    const statusDistribution = await prisma.customer.groupBy({
      by: ['status'],
      where: customerMatch,
      _count: { _all: true },
    });

    const formattedStatusDist = statusDistribution.map((stat) => ({
      name: formatStatusName(stat.status),
      value: stat._count._all,
      percentage:
        totalCustomers > 0
          ? ((stat._count._all / totalCustomers) * 100).toFixed(1)
          : '0',
    }));

    const todayFollowups = await prisma.followup.count({
      where: followupQuery(followupDateMatch, {
        followupDate: today,
        status: 'pending',
      }),
    });
    const completedFollowups = await prisma.followup.count({
      where: followupQuery(followupDateMatch, { status: 'completed' }),
    });
    const overdueFollowups = await prisma.followup.count({
      where: followupQuery(followupDateMatch, {
        followupDate: { lt: today },
        status: 'pending',
      }),
    });

    const totalFollowupsInRange = await prisma.followup.count({
      where: followupQuery(followupDateMatch, {}),
    });
    const successRatePct =
      totalFollowupsInRange > 0
        ? ((completedFollowups / totalFollowupsInRange) * 100).toFixed(0)
        : '0';

    const completedRows = await prisma.followup.findMany({
      where: followupQuery(followupDateMatch, { status: 'completed' }),
      select: { followupDate: true },
    });
    const byDate = {};
    for (const row of completedRows) {
      const k = row.followupDate;
      byDate[k] = (byDate[k] || 0) + 1;
    }
    const recentActivity = Object.entries(byDate)
      .map(([d, count]) => ({ _id: d, count }))
      .sort((a, b) => String(b._id).localeCompare(String(a._id)))
      .slice(0, 7);

    const [conversionTrend, followupWeekly, leadByService, insights] = await Promise.all([
      buildConversionTrend(),
      buildFollowupDailySeries(followupDateMatch),
      buildLeadByService(customerMatch),
      buildInsights(
        followupDateMatch,
        totalCustomers,
        closedDeals,
        overdueFollowups
      ),
    ]);

    return {
      metrics: {
        totalCustomers,
        activeLeads,
        closedDeals,
        conversionRate:
          totalCustomers > 0
            ? ((closedDeals / totalCustomers) * 100).toFixed(1)
            : '0',
        todayFollowups,
        completedFollowups,
        overdueFollowups,
        successRate: successRatePct,
      },
      charts: {
        statusDistribution: formattedStatusDist,
        recentActivity,
        conversionTrend,
        followupWeekly,
        leadByService,
      },
      insights,
    };
  }
}

module.exports = new AnalyticsService();

const Customer = require('../models/Customer');
const Followup = require('../models/Followup');

function parseRange(req) {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) return { customerMatch: {}, followupDateMatch: {} };

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return { customerMatch: {}, followupDateMatch: {} };
  }

  const dayStart = startDate.split('T')[0];
  const dayEnd = endDate.split('T')[0];

  return {
    customerMatch: { createdAt: { $gte: start, $lte: end } },
    followupDateMatch: { date: { $gte: dayStart, $lte: dayEnd } },
  };
}

function formatStatusName(id) {
  if (!id) return 'Unknown';
  const s = String(id);
  return s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');
}

/** Combine optional date-range filter with other follow-up conditions without clobbering `date`. */
function followupQuery(rangeMatch, extra) {
  if (!rangeMatch || Object.keys(rangeMatch).length === 0) return extra;
  return { $and: [rangeMatch, extra] };
}

exports.getFullAnalytics = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const { customerMatch, followupDateMatch } = parseRange(req);

    const totalCustomers = await Customer.countDocuments(customerMatch);
    const activeLeads = await Customer.countDocuments({
      ...customerMatch,
      status: { $in: ['lead', 'interested'] },
    });
    const closedDeals = await Customer.countDocuments({
      ...customerMatch,
      status: 'closed',
    });

    const statusDistribution = await Customer.aggregate([
      { $match: customerMatch },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const formattedStatusDist = statusDistribution.map((stat) => ({
      name: formatStatusName(stat._id),
      value: stat.count,
      percentage:
        totalCustomers > 0 ? ((stat.count / totalCustomers) * 100).toFixed(1) : 0,
    }));

    const todayFollowups = await Followup.countDocuments(
      followupQuery(followupDateMatch, { date: today, status: 'pending' })
    );
    const completedFollowups = await Followup.countDocuments(
      followupQuery(followupDateMatch, { status: 'completed' })
    );
    const overdueFollowups = await Followup.countDocuments(
      followupQuery(followupDateMatch, { date: { $lt: today }, status: 'pending' })
    );

    const recentMatch = followupQuery(followupDateMatch, { status: 'completed' });
    const recentFollowups = await Followup.aggregate([
      { $match: recentMatch },
      { $group: { _id: '$date', count: { $sum: 1 } } },
      { $sort: { _id: -1 } },
      { $limit: 7 },
    ]);

    res.status(200).json({
      metrics: {
        totalCustomers,
        activeLeads,
        closedDeals,
        conversionRate:
          totalCustomers > 0
            ? ((closedDeals / totalCustomers) * 100).toFixed(1)
            : 0,
        todayFollowups,
        completedFollowups,
        overdueFollowups,
        successRate: '68',
      },
      charts: {
        statusDistribution: formattedStatusDist,
        recentActivity: recentFollowups,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error generating analytics', error: err.message });
  }
};

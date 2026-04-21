const Customer = require('../models/Customer');
const Followup = require('../models/Followup');

exports.getDashboardStats = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    // Run all counts in parallel for maximum speed
    const [
      totalCustomers,
      totalLeads,
      totalClosed,
      pendingFollowups,
      todayTasks
    ] = await Promise.all([
      Customer.countDocuments(),
      Customer.countDocuments({ status: 'lead' }),
      Customer.countDocuments({ status: 'closed' }),
      Followup.countDocuments({ status: 'pending' }),
      Followup.countDocuments({ date: today, status: 'pending' }),
    ]);

    // Calculate Conversion Rate (Safely)
    const conversionRate = totalCustomers > 0 
      ? ((totalClosed / totalCustomers) * 100).toFixed(1) 
      : 0;

    res.status(200).json({
      cards: {
        totalCustomers,
        totalLeads,
        totalClosed,
        pendingFollowups,
        todayTasks,
        conversionRate,
      },
      // Optional: Add data for a small chart
      statusDistribution: {
        lead: totalLeads,
        interested: await Customer.countDocuments({ status: 'interested' }),
        negotiation: await Customer.countDocuments({ status: 'negotiation' }),
        closed: totalClosed
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching dashboard stats", error: err.message });
  }
};
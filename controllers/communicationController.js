const Communication = require('../models/Communication');

// Log a new communication
exports.logCommunication = async (req, res) => {
  try {
    const newLog = new Communication(req.body);
    const savedLog = await newLog.save();
    res.status(201).json(savedLog);
  } catch (err) {
    res.status(400).json({ message: "Error saving log", error: err.message });
  }
};

// Get all communications (For the History Page)
exports.getAllCommunications = async (req, res) => {
  try {
    const logs = await Communication.find().sort({ date: -1 });
    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching logs", error: err.message });
  }
};

// Get communications for a specific customer (For the Customer Detail Page)
exports.getCustomerHistory = async (req, res) => {
  try {
    const logs = await Communication.find({ customerId: req.params.customerId }).sort({ date: -1 });
    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching customer history", error: err.message });
  }
};
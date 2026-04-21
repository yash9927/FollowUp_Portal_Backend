const Customer = require('../models/Customer');

// Search / filter (query: search, status, service) — separate from list-all
exports.searchCustomers = async (req, res) => {
  try {
    const { search = '', status = '', service = '' } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (service) filter.service = service;

    if (search) {
      const rx = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { name: rx },
        { phone: rx },
        { email: rx },
      ];
    }

    const customers = await Customer.find(filter).sort({ createdAt: -1 });
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ message: 'Error searching customers', error: err.message });
  }
};

// 1. CREATE (POST)
exports.createCustomer = async (req, res) => {
  try {
    const newCustomer = new Customer(req.body);
    const savedCustomer = await newCustomer.save();
    res.status(201).json(savedCustomer);
  } catch (err) {
    res.status(400).json({ message: "Error saving customer", error: err.message });
  }
};

// 2. GET BY ID (GET) - For viewing/editing a specific record
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.status(200).json(customer);
  } catch (err) {
    res.status(500).json({ message: "Error fetching customer", error: err.message });
  }
};

// 3. UPDATE (PUT)
exports.updateCustomer = async (req, res) => {
  try {
    // { new: true } ensures it returns the updated document, not the old one
    const updatedCustomer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedCustomer) return res.status(404).json({ message: "Customer not found" });
    res.status(200).json(updatedCustomer);
  } catch (err) {
    res.status(400).json({ message: "Error updating customer", error: err.message });
  }
};

// 4. DELETE (DELETE)
exports.deleteCustomer = async (req, res) => {
  try {
    const deletedCustomer = await Customer.findByIdAndDelete(req.params.id);
    if (!deletedCustomer) return res.status(404).json({ message: "Customer not found" });
    res.status(200).json({ message: "Customer deleted successfully", id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Error deleting customer", error: err.message });
  }
};

// 5. GET LIST (GET)
exports.getCustomersList = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ message: "Error fetching customers list", error: err.message });
  }
};
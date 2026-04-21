const Followup = require('../models/Followup');

// 1. CREATE
exports.createFollowup = async (req, res) => {
  try {
    const newFollowup = new Followup(req.body);
    const savedFollowup = await newFollowup.save();
    res.status(201).json(savedFollowup);
  } catch (err) {
    res.status(400).json({ message: "Error saving follow-up", error: err.message });
  }
};

// 2. GET LIST (All Follow-ups)
exports.getFollowupsList = async (req, res) => {
  try {
    const followups = await Followup.find().sort({ date: 1, time: 1 }); // Sort by upcoming dates
    res.status(200).json(followups);
  } catch (err) {
    res.status(500).json({ message: "Error fetching follow-ups", error: err.message });
  }
};

// 3. GET BY ID
exports.getFollowupById = async (req, res) => {
  try {
    const followup = await Followup.findById(req.params.id);
    if (!followup) return res.status(404).json({ message: "Follow-up not found" });
    res.status(200).json(followup);
  } catch (err) {
    res.status(500).json({ message: "Error fetching follow-up", error: err.message });
  }
};

// 4. UPDATE
exports.updateFollowup = async (req, res) => {
  try {
    const updatedFollowup = await Followup.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedFollowup) return res.status(404).json({ message: "Follow-up not found" });
    res.status(200).json(updatedFollowup);
  } catch (err) {
    res.status(400).json({ message: "Error updating follow-up", error: err.message });
  }
};

// Mark complete — dedicated operation (PATCH)
exports.completeFollowup = async (req, res) => {
  try {
    const updated = await Followup.findByIdAndUpdate(
      req.params.id,
      { status: 'completed' },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Follow-up not found' });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Error completing follow-up', error: err.message });
  }
};

// 5. DELETE
exports.deleteFollowup = async (req, res) => {
  try {
    const deletedFollowup = await Followup.findByIdAndDelete(req.params.id);
    if (!deletedFollowup) return res.status(404).json({ message: "Follow-up not found" });
    res.status(200).json({ message: "Follow-up deleted successfully", id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Error deleting follow-up", error: err.message });
  }
};
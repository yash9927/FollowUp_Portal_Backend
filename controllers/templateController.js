const Template = require('../models/Template');

exports.getTemplates = async (req, res) => {
  try {
    const templates = await Template.find().sort({ createdAt: -1 });
    res.status(200).json(templates);
  } catch (err) {
    res.status(500).json({ message: "Error fetching templates", error: err.message });
  }
};

exports.createTemplate = async (req, res) => {
  try {
    const newTemplate = new Template(req.body);
    const savedTemplate = await newTemplate.save();
    res.status(201).json(savedTemplate);
  } catch (err) {
    res.status(400).json({ message: "Error saving template", error: err.message });
  }
};

exports.updateTemplate = async (req, res) => {
  try {
    const updatedTemplate = await Template.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedTemplate);
  } catch (err) {
    res.status(400).json({ message: "Error updating template", error: err.message });
  }
};

exports.deleteTemplate = async (req, res) => {
  try {
    await Template.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Template deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting template", error: err.message });
  }
};
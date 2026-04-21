/**
 * Separate endpoints for dropdown / filter options (single source of truth for UI + API).
 */

exports.getCustomerStatuses = (req, res) => {
  res.status(200).json({
    options: [
      { value: 'lead', label: 'Lead' },
      { value: 'interested', label: 'Interested' },
      { value: 'negotiation', label: 'Negotiation' },
      { value: 'closed', label: 'Closed' },
      { value: 'not-interested', label: 'Not Interested' },
    ],
  });
};

exports.getServices = (req, res) => {
  res.status(200).json({
    options: [
      { value: 'Website Development', label: 'Website Development' },
      { value: 'Digital Marketing', label: 'Digital Marketing' },
      { value: 'Mobile App Development', label: 'Mobile App Development' },
    ],
  });
};

exports.getFollowupTypes = (req, res) => {
  res.status(200).json({
    options: [
      { value: 'call', label: 'Phone Call' },
      { value: 'whatsapp', label: 'WhatsApp' },
      { value: 'email', label: 'Email' },
      { value: 'meeting', label: 'Meeting' },
    ],
  });
};

exports.getFollowupPriorities = (req, res) => {
  res.status(200).json({
    options: [
      { value: 'high', label: 'High' },
      { value: 'medium', label: 'Medium' },
      { value: 'low', label: 'Low' },
    ],
  });
};

exports.getFollowupStatuses = (req, res) => {
  res.status(200).json({
    options: [
      { value: 'pending', label: 'Pending' },
      { value: 'completed', label: 'Completed' },
    ],
  });
};

exports.getCommunicationTypes = (req, res) => {
  res.status(200).json({
    options: [
      { value: 'call', label: 'Phone Call' },
      { value: 'whatsapp', label: 'WhatsApp' },
      { value: 'email', label: 'Email' },
    ],
  });
};

exports.getCommunicationDirections = (req, res) => {
  res.status(200).json({
    options: [
      { value: 'inbound', label: 'Inbound' },
      { value: 'outbound', label: 'Outbound' },
    ],
  });
};

exports.getTemplateTypes = (req, res) => {
  res.status(200).json({
    options: [
      { value: 'whatsapp', label: 'WhatsApp' },
      { value: 'email', label: 'Email' },
    ],
  });
};

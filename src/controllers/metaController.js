const { successResponse } = require('../utils/apiResponse');

function optionsPayload(options) {
  return {
    headers: [],
    identityCol: [],
    listData: [{ options }],
    pagination: [],
  };
}

exports.customerStatuses = (req, res) =>
  successResponse(res, {
    message: 'Success',
    data: optionsPayload([
      { value: 'lead', label: 'Lead' },
      { value: 'interested', label: 'Interested' },
      { value: 'negotiation', label: 'Negotiation' },
      { value: 'closed', label: 'Closed' },
      { value: 'not-interested', label: 'Not Interested' },
    ]),
  });

exports.services = (req, res) =>
  successResponse(res, {
    message: 'Success',
    data: optionsPayload([
      { value: 'Website Development', label: 'Website Development' },
      { value: 'Digital Marketing', label: 'Digital Marketing' },
      { value: 'Mobile App Development', label: 'Mobile App Development' },
    ]),
  });

exports.followupTypes = (req, res) =>
  successResponse(res, {
    message: 'Success',
    data: optionsPayload([
      { value: 'call', label: 'Phone Call' },
      { value: 'whatsapp', label: 'WhatsApp' },
      { value: 'email', label: 'Email' },
      { value: 'meeting', label: 'Meeting' },
    ]),
  });

exports.followupPriorities = (req, res) =>
  successResponse(res, {
    message: 'Success',
    data: optionsPayload([
      { value: 'high', label: 'High' },
      { value: 'medium', label: 'Medium' },
      { value: 'low', label: 'Low' },
    ]),
  });

exports.followupStatuses = (req, res) =>
  successResponse(res, {
    message: 'Success',
    data: optionsPayload([
      { value: 'pending', label: 'Pending' },
      { value: 'completed', label: 'Completed' },
    ]),
  });

exports.communicationTypes = (req, res) =>
  successResponse(res, {
    message: 'Success',
    data: optionsPayload([
      { value: 'call', label: 'Phone Call' },
      { value: 'whatsapp', label: 'WhatsApp' },
      { value: 'email', label: 'Email' },
    ]),
  });

exports.communicationDirections = (req, res) =>
  successResponse(res, {
    message: 'Success',
    data: optionsPayload([
      { value: 'inbound', label: 'Inbound' },
      { value: 'outbound', label: 'Outbound' },
    ]),
  });

exports.templateTypes = (req, res) =>
  successResponse(res, {
    message: 'Success',
    data: optionsPayload([
      { value: 'whatsapp', label: 'WhatsApp' },
      { value: 'email', label: 'Email' },
    ]),
  });

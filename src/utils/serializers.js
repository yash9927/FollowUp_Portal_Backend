const { formatDisplayDateTime } = require('./dateFormat');

function serializeCustomer(c) {
  if (!c) return null;
  return {
    _id: String(c.customerId),
    id: c.customerId,
    name: c.name,
    phone: c.phone,
    email: c.email ?? '',
    service: c.service,
    status: c.status,
    nextFollowup: c.nextFollowup ?? '',
    notes: c.notes ?? '',
    createdAt: c.createdAt,
  };
}

function serializeFollowup(f) {
  if (!f) return null;
  return {
    _id: String(f.followupId),
    id: f.followupId,
    customerId: String(f.customerId),
    customerName: f.customerName,
    date: f.followupDate,
    time: f.followupTime,
    type: f.type,
    priority: f.priority,
    status: f.status,
    notes: f.notes ?? '',
    createdAt: f.createdAt,
  };
}

function serializeCommunication(x) {
  if (!x) return null;
  const d = x.date;
  const dateIso =
    d instanceof Date ? d.toISOString() : d ? new Date(d).toISOString() : null;
  return {
    _id: String(x.communicationId),
    id: x.communicationId,
    customerId: String(x.customerId),
    customerName: x.customerName,
    type: x.type,
    direction: x.direction,
    date: dateIso,
    duration: x.duration ?? null,
    notes: x.notes ?? null,
    message: x.message ?? null,
    subject: x.subject ?? null,
    createdAt: x.createdAt,
  };
}

function serializeTemplate(t) {
  if (!t) return null;
  return {
    _id: String(t.templateId),
    id: t.templateId,
    name: t.name,
    type: t.type,
    message: t.message,
    createdAt: t.createdAt,
  };
}

function serializeUserPublic(u) {
  if (!u) return null;
  return {
    id: u.userId,
    name: u.name,
    email: u.email,
  };
}

module.exports = {
  serializeCustomer,
  serializeFollowup,
  serializeCommunication,
  serializeTemplate,
  serializeUserPublic,
  formatDisplayDateTime,
};

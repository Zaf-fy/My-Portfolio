const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Contact = require("../../models/Contact");
const { sendContactEmailNotification } = require("../../services/emailService");
const { logActivity } = require("../../services/activityLogService");

// @desc    Get All Contact Enquiries (Admin)
// @route   GET /api/admin/contacts
// @access  Private
const getAdminContacts = asyncHandler(async (req, res) => {
  const { search, status, projectType, startDate, endDate, page = 1, limit = 20 } = req.query;

  const query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { subject: { $regex: search, $options: "i" } },
      { message: { $regex: search, $options: "i" } }
    ];
  }

  if (status) query.status = status;
  if (projectType) query.projectType = projectType;

  if (startDate || endDate) {
    query.createdAt = {};
    if (startDate) query.createdAt.$gte = new Date(startDate);
    if (endDate) query.createdAt.$lte = new Date(endDate);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [contacts, total] = await Promise.all([
    Contact.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
    Contact.countDocuments(query)
  ]);

  return ApiResponse.success(res, "Contact enquiries retrieved successfully.", {
    contacts,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      pages: Math.ceil(total / Number(limit))
    }
  });
});

// @desc    Get Single Contact Enquiry by ID
// @route   GET /api/admin/contacts/:id
// @access  Private
const getContactById = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) return ApiResponse.error(res, "Contact enquiry not found.", [], 404);

  // Auto-mark as read if new
  if (contact.status === "new") {
    contact.status = "read";
    await contact.save();
  }

  return ApiResponse.success(res, "Contact enquiry retrieved successfully.", contact);
});

// @desc    Update Contact Status
// @route   PATCH /api/admin/contacts/:id/status
// @access  Private
const updateContactStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!["new", "read", "replied", "archived", "spam"].includes(status)) {
    return ApiResponse.error(res, "Invalid status value.", [], 400);
  }

  const contact = await Contact.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!contact) return ApiResponse.error(res, "Contact enquiry not found.", [], 404);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_CONTACT_STATUS",
    module: "contacts",
    entityType: "Contact",
    entityId: contact._id,
    entityName: `Message from ${contact.name}`,
    description: `Updated contact status to '${status}'.`,
    req
  });

  return ApiResponse.success(res, `Contact status updated to ${status}.`, contact);
});

// @desc    Update Internal Admin Notes
// @route   PATCH /api/admin/contacts/:id/notes
// @access  Private
const updateContactNotes = asyncHandler(async (req, res) => {
  const { adminNotes } = req.body;

  const contact = await Contact.findByIdAndUpdate(req.params.id, { adminNotes: adminNotes || "" }, { new: true });
  if (!contact) return ApiResponse.error(res, "Contact enquiry not found.", [], 404);

  return ApiResponse.success(res, "Internal notes updated successfully.", contact);
});

// @desc    Reply to Contact Enquiry via Email
// @route   POST /api/admin/contacts/:id/reply
// @access  Private
const replyContact = asyncHandler(async (req, res) => {
  const { replyMessage, replySubject } = req.body;

  if (!replyMessage) {
    return ApiResponse.error(res, "Reply message is required.", [], 400);
  }

  const contact = await Contact.findById(req.params.id);
  if (!contact) return ApiResponse.error(res, "Contact enquiry not found.", [], 404);

  // Trigger non-private reply email (does NOT include internal notes)
  await sendContactEmailNotification({
    name: contact.name,
    email: contact.email,
    subject: replySubject || `Re: ${contact.subject}`,
    message: replyMessage,
    projectType: contact.projectType
  });

  contact.status = "replied";
  await contact.save();

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "REPLY_CONTACT",
    module: "contacts",
    entityType: "Contact",
    entityId: contact._id,
    entityName: `Reply to ${contact.email}`,
    req
  });

  return ApiResponse.success(res, `Reply sent to ${contact.email} successfully.`);
});

// @desc    Export Contacts as CSV
// @route   GET /api/admin/contacts/export
// @access  Private
const exportContactsCSV = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 }).lean();

  let csv = "ID,Name,Email,Phone,Subject,ProjectType,BudgetRange,Status,CreatedAt\n";

  contacts.forEach((c) => {
    const cleanSubject = `"${(c.subject || "").replace(/"/g, '""')}"`;
    const cleanName = `"${(c.name || "").replace(/"/g, '""')}"`;
    csv += `${c._id},${cleanName},${c.email},${c.phone || ""},${cleanSubject},${c.projectType},${c.budgetRange || ""},${c.status},${c.createdAt.toISOString()}\n`;
  });

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", 'attachment; filename="contact_enquiries.csv"');
  return res.status(200).send(csv);
});

// @desc    Delete Single Contact Enquiry
// @route   DELETE /api/admin/contacts/:id
// @access  Private
const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);
  if (!contact) return ApiResponse.error(res, "Contact enquiry not found.", [], 404);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "DELETE_CONTACT",
    module: "contacts",
    entityType: "Contact",
    entityId: contact._id,
    entityName: `Message from ${contact.name}`,
    req
  });

  return ApiResponse.success(res, "Contact enquiry deleted successfully.");
});

// @desc    Bulk Perform Operations (status update / delete)
// @route   POST /api/admin/contacts/bulk
// @access  Private
const bulkContactAction = asyncHandler(async (req, res) => {
  const { ids, action, status } = req.body; // action: 'update_status' | 'delete'

  if (!Array.isArray(ids) || ids.length === 0) {
    return ApiResponse.error(res, "Please select at least one contact enquiry.", [], 400);
  }

  if (action === "delete") {
    await Contact.deleteMany({ _id: { $in: ids } });
    await logActivity({
      admin: req.admin._id,
      adminName: req.admin.name,
      action: "BULK_DELETE_CONTACTS",
      module: "contacts",
      description: `Bulk deleted ${ids.length} contact enquiries.`,
      req
    });
    return ApiResponse.success(res, `Bulk deleted ${ids.length} contact enquiries.`);
  }

  if (action === "update_status" && status) {
    await Contact.updateMany({ _id: { $in: ids } }, { status });
    await logActivity({
      admin: req.admin._id,
      adminName: req.admin.name,
      action: "BULK_UPDATE_CONTACT_STATUS",
      module: "contacts",
      description: `Bulk updated ${ids.length} contacts to status '${status}'.`,
      req
    });
    return ApiResponse.success(res, `Bulk updated ${ids.length} contacts to '${status}'.`);
  }

  return ApiResponse.error(res, "Invalid bulk action request.", [], 400);
});

module.exports = {
  getAdminContacts,
  getContactById,
  updateContactStatus,
  updateContactNotes,
  replyContact,
  exportContactsCSV,
  deleteContact,
  bulkContactAction
};

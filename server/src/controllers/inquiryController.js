const inquiryModel = require('../models/inquiryModel');
const { validateInquiry } = require('../validators/inquiryValidator');
const { sendSuccess, sendError } = require('../utils/http');
const asyncHandler = require('../utils/asyncHandler');

const createInquiry = asyncHandler(async (req, res) => {
  const result = validateInquiry(req.body);
  if (!result.isValid) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: result.errors
    });
  }

  const inquiry = await inquiryModel.create({
    fullName: String(req.body.fullName).trim(),
    phone: String(req.body.phone).trim(),
    message: String(req.body.message).trim()
  });

  return sendSuccess(res, 201, 'Inquiry submitted successfully.', inquiry);
});

const listInquiries = asyncHandler(async (req, res) => {
  const inquiries = await inquiryModel.list(req.query.limit);
  return sendSuccess(res, 200, 'Inquiries retrieved.', inquiries);
});

const updateInquiryStatus = asyncHandler(async (req, res) => {
  const allowed = ['new', 'contacted', 'closed'];
  const status = String(req.body.status || '').toLowerCase();

  if (!allowed.includes(status)) {
    return sendError(res, 400, `Status must be one of: ${allowed.join(', ')}.`);
  }

  const inquiry = await inquiryModel.updateStatus(req.params.id, status);
  if (!inquiry) return sendError(res, 404, 'Inquiry not found.');
  return sendSuccess(res, 200, 'Inquiry status updated.', inquiry);
});

module.exports = { createInquiry, listInquiries, updateInquiryStatus };

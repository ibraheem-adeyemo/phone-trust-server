import Report from '../models/Report.js';
import Phone from '../models/Phone.js';
import asyncHandler from 'express-async-handler';

// @desc    Create a new report for a phone
// @route   POST /api/reports
// @access  Private
export const createReport = asyncHandler(async (req, res) => {
  const { phoneId, reason } = req.body;

  const phone = await Phone.findById(phoneId);
  if (!phone) {
    res.status(404);
    throw new Error('Phone not found');
  }

  const report = await Report.create({
    phone: phoneId,
    reporter: req.user._id,
    reason,
  });

  res.status(201).json(report);
});

// @desc    Get all reports (admin only)
// @route   GET /api/reports
// @access  Private/Admin
export const getAllReports = asyncHandler(async (req, res) => {
  const reports = await Report.find()
    .populate('phone', 'brand model imei')
    .populate('reporter', 'name email');
  res.json(reports);
});

// @desc    Update report status (admin only)
// @route   PATCH /api/reports/:id/status
// @access  Private/Admin
export const updateReportStatus = asyncHandler(async (req, res) => {
  const { status, adminNote } = req.body;
  const report = await Report.findById(req.params.id);

  if (!report) {
    res.status(404);
    throw new Error('Report not found');
  }

  report.status = status || report.status;
  report.adminNote = adminNote || report.adminNote;
  await report.save();

  res.json(report);
});
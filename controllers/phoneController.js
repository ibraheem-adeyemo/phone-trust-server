import Phone from '../models/Phone.js';
import Report from '../models/Report.js';
import asyncHandler from 'express-async-handler';

// @desc    Register a new phone
// @route   POST /api/phones
// @access  Private
export const registerPhone = asyncHandler(async (req, res) => {
  const { brand, model, imei, proofOfOwnership } = req.body;

  // Check for duplicate IMEI
  const phoneExists = await Phone.findOne({ imei });
  if (phoneExists) {
    res.status(400);
    throw new Error('Phone with this IMEI already exists');
  }

  // Handle proofOfOwnership (file or text)
  let ownershipProof = null;
  if (req.file) {
    const uploadResult = await cloudinary.uploader.upload(req.file.path, {
      folder: 'proof_of_ownership',
    });
    ownershipProof = uploadResult.secure_url;
  } else if (proofOfOwnership) {
    // Otherwise, use text receipt
    ownershipProof = proofOfOwnership;
  }

  const phone = await Phone.create({
    brand,
    model,
    imei,
    registeredBy: req.user._id,
    proofOfOwnership: ownershipProof,
  });

  res.status(201).json(phone);
});

// @desc    Get phone by IMEI
// @route   GET /api/phones/:imei
// @access  Public
export const getPhoneByIMEI = asyncHandler(async (req, res) => {
  const phone = await Phone.findOne({ imei: req.params.imei }).populate('registeredBy', 'name email');

  if (!phone) {
    res.status(404);
    throw new Error('Phone not found');
  }

  res.json(phone);
});

// @desc    Report a phone as lost
// @route   POST /api/phones/:imei/report
// @access  Private
export const reportPhoneAsLost = asyncHandler(async (req, res) => {
  const { reason } = req.body;
  const { imei } = req.params;

  const phone = await Phone.findOne({ imei });
  if (!phone) {
    res.status(404);
    throw new Error('Phone not found');
  }

  // Mark phone as lost
  phone.isLost = true;
  await phone.save();

  // Create a lost report
  const report = await Report.create({
    phone: phone._id,
    reporter: req.user._id,
    reason: reason || 'Reported as lost',
    status: 'pending',
  });

  res.status(201).json({
    message: 'Phone reported as lost',
    phone,
    report,
  });
});

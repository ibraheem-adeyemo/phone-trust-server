import Phone from '../models/Phone.js';
import asyncHandler from 'express-async-handler';

// @desc    Register a new phone
// @route   POST /api/phones
// @access  Private
export const registerPhone = asyncHandler(async (req, res) => {
  const { brand, model, imei } = req.body;

  const phoneExists = await Phone.findOne({ imei });
  if (phoneExists) {
    res.status(400);
    throw new Error('Phone with this IMEI already exists');
  }

  const phone = await Phone.create({
    brand,
    model,
    imei,
    registeredBy: req.user._id,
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

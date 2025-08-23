import express from 'express';
import {
  registerPhone,
  getPhoneByIMEI,
  reportPhoneAsLost
} from '../controllers/phoneController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// POST /api/phones/register
router.post('/register', authMiddleware, upload.single('proofFile'), registerPhone);

// GET /api/phones/:imei
router.get('/:imei', getPhoneByIMEI);

// POST /api/phones/:imei/report
router.post('/:imei/report', authMiddleware, reportPhoneAsLost);

export default router;

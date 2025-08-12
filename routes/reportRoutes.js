import express from 'express';
import {
  createReport,
  getAllReports,
  updateReportStatus
} from '../controllers/reportController.js';
import { authMiddleware, adminMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

// POST /api/reports
router.post('/', authMiddleware, createReport);

// GET /api/reports (admin only)
router.get('/', authMiddleware, adminMiddleware, getAllReports);

// PATCH /api/reports/:id/status (admin only)
router.patch('/:id/status', authMiddleware, adminMiddleware, updateReportStatus);

export default router;

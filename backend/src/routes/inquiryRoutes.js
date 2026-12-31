import express from 'express';
import { createInquiry, getInquiries } from '../controllers/inquiryController.js';
import { inquiryRateLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/', inquiryRateLimiter, createInquiry);
router.get('/', getInquiries);

export default router;

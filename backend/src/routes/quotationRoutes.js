import express from 'express';
import {
  getQuotations,
  getQuotation,
  createQuotation,
  updateQuotation,
  confirmQuotation,
  cancelQuotation,
  deleteQuotation
} from '../controllers/quotationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getQuotations);
router.get('/:id', protect, getQuotation);
router.post('/', protect, authorize('customer'), createQuotation);
router.put('/:id', protect, updateQuotation);
router.put('/:id/confirm', protect, authorize('customer'), confirmQuotation);
router.put('/:id/cancel', protect, cancelQuotation);
router.delete('/:id', protect, deleteQuotation);

export default router;

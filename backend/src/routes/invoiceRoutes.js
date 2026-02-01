import express from 'express';
import {
  getInvoices,
  getInvoice,
  createInvoice,
  addPayment
} from '../controllers/invoiceController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getInvoices);
router.get('/:id', protect, getInvoice);
router.post('/', protect, authorize('vendor', 'admin'), createInvoice);
router.post('/:id/payment', protect, addPayment);

export default router;

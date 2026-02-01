import express from 'express';
import {
  getRentalOrders,
  getRentalOrder,
  createRentalOrder,
  updateOrderStatus,
  cancelOrder
} from '../controllers/rentalOrderController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getRentalOrders);
router.get('/:id', protect, getRentalOrder);
router.post('/', protect, authorize('customer'), createRentalOrder);
router.put('/:id/status', protect, authorize('vendor', 'admin'), updateOrderStatus);
router.put('/:id/cancel', protect, cancelOrder);

export default router;

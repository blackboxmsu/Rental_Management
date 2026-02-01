import express from 'express';
import {
  getDashboard,
  getProductAnalytics,
  getTrends,
  getTopProducts,
  getCustomerStats
} from '../controllers/analyticsController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', protect, authorize('vendor', 'admin'), getDashboard);
router.get('/product-utilization', protect, authorize('vendor', 'admin'), getProductAnalytics);
router.get('/trends', protect, authorize('vendor', 'admin'), getTrends);
router.get('/top-products', protect, authorize('vendor', 'admin'), getTopProducts);
router.get('/customer-stats', protect, authorize('vendor', 'admin'), getCustomerStats);

export default router;

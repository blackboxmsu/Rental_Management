import express from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  checkAvailability,
  calculatePrice,
} from '../controllers/productController.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';
import { uploadMultiple, handleMulterError } from '../middleware/upload.js';

const router = express.Router();

router.get('/', optionalAuth, getProducts);
router.get('/:id', optionalAuth, getProduct);
router.post('/', protect, authorize('vendor', 'admin'), uploadMultiple, handleMulterError, createProduct);
router.put('/:id', protect, authorize('vendor', 'admin'), uploadMultiple, handleMulterError, updateProduct);
router.delete('/:id', protect, authorize('vendor', 'admin'), deleteProduct);
router.post('/:id/check-availability', checkAvailability);
router.post('/:id/calculate-price', calculatePrice);

export default router;

import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  getDashboardData,
  getProductUtilization,
  getRentalTrends,
  getMostRentedProducts,
  getCustomerAnalytics
} from '../utils/analytics.js';

export const getDashboard = asyncHandler(async (req, res, next) => {
  const { timeframe = 'month' } = req.query;
  
  const vendorId = req.user.role === 'vendor' ? req.user._id : null;
  
  const data = await getDashboardData(vendorId, timeframe);
  
  res.status(200).json({
    success: true,
    data
  });
});

export const getProductAnalytics = asyncHandler(async (req, res, next) => {
  const { productId, startDate, endDate } = req.query;
  
  if (!productId || !startDate || !endDate) {
    return res.status(400).json({
      success: false,
      error: 'Please provide productId, startDate, and endDate'
    });
  }
  
  const utilization = await getProductUtilization(productId, startDate, endDate);
  
  res.status(200).json({
    success: true,
    data: utilization
  });
});

export const getTrends = asyncHandler(async (req, res, next) => {
  const { period = 'month', limit = 12 } = req.query;
  
  const vendorId = req.user.role === 'vendor' ? req.user._id : null;
  
  const trends = await getRentalTrends(vendorId, period, Number(limit));
  
  res.status(200).json({
    success: true,
    data: trends
  });
});

export const getTopProducts = asyncHandler(async (req, res, next) => {
  const { limit = 10 } = req.query;
  
  const vendorId = req.user.role === 'vendor' ? req.user._id : null;
  
  const products = await getMostRentedProducts(vendorId, Number(limit));
  
  res.status(200).json({
    success: true,
    data: products
  });
});

export const getCustomerStats = asyncHandler(async (req, res, next) => {
  const vendorId = req.user.role === 'vendor' ? req.user._id : null;
  
  const stats = await getCustomerAnalytics(vendorId);
  
  res.status(200).json({
    success: true,
    data: stats
  });
});

export default {
  getDashboard,
  getProductAnalytics,
  getTrends,
  getTopProducts,
  getCustomerStats
};

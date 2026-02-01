import RentalOrder from '../models/RentalOrder.js';
import Quotation from '../models/Quotation.js';
import Invoice from '../models/Invoice.js';
import { PickupDocument, ReturnDocument } from '../models/Documents.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import ErrorResponse from '../utils/errorResponse.js';

export const getRentalOrders = asyncHandler(async (req, res, next) => {
  const { status, page = 1, limit = 20 } = req.query;
  const query = {};

  if (req.user.role === 'customer') {
    query.customer = req.user._id;
  } else if (req.user.role === 'vendor') {
    query.vendor = req.user._id;
  }

  if (status) query.status = status;

  const orders = await RentalOrder.find(query)
    .populate('customer vendor quotation invoice')
    .sort('-createdAt')
    .limit(Number(limit))
    .skip((page - 1) * limit);

  const total = await RentalOrder.countDocuments(query);

  res.status(200).json({
    success: true,
    count: orders.length,
    total,
    data: orders
  });
});

export const getRentalOrder = asyncHandler(async (req, res, next) => {
  const order = await RentalOrder.findById(req.params.id)
    .populate('customer vendor quotation invoice');

  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }

  if (req.user.role === 'customer' && order.customer.toString() !== req.user._id.toString() ||
    req.user.role === 'vendor' && order.vendor.toString() !== req.user._id.toString()) {
    return next(new ErrorResponse('Not authorized', 403));
  }

  res.status(200).json({ success: true, data: order });
});

export const createRentalOrder = asyncHandler(async (req, res, next) => {
  const { quotationId, deliveryAddress, pickupInstructions } = req.body;

  const quotation = await Quotation.findById(quotationId);

  if (!quotation) {
    return next(new ErrorResponse('Quotation not found', 404));
  }

  if (quotation.status !== 'confirmed') {
    return next(new ErrorResponse('Quotation must be confirmed first', 400));
  }

  if (quotation.convertedToOrder) {
    return next(new ErrorResponse('Order already created from this quotation', 400));
  }

  const validation = await quotation.validateAvailability();
  if (!validation.valid) {
    return res.status(400).json({
      success: false,
      message: 'Products not available',
      errors: validation.errors
    });
  }

  const order = await RentalOrder.create({
    quotation: quotation._id,
    customer: quotation.customer,
    vendor: quotation.vendor,
    items: quotation.items,
    subtotal: quotation.subtotal,
    taxAmount: quotation.taxAmount || 0,
    discount: quotation.discount,
    total: quotation.total,
    deliveryAddress,
    pickupInstructions,
    status: 'confirmed'
  });

  await order.createReservations();

  quotation.convertedToOrder = true;
  quotation.rentalOrder = order._id;
  await quotation.save();

  res.status(201).json({ success: true, data: order });
});

export const updateOrderStatus = asyncHandler(async (req, res, next) => {
  const order = await RentalOrder.findById(req.params.id);

  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }

  if (req.user.role === 'vendor' && order.vendor.toString() !== req.user._id.toString()) {
    return next(new ErrorResponse('Not authorized', 403));
  }

  order.status = req.body.status;
  await order.save();

  res.status(200).json({ success: true, data: order });
});

export const cancelOrder = asyncHandler(async (req, res, next) => {
  const order = await RentalOrder.findById(req.params.id);

  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }

  if (order.status !== 'draft' && order.status !== 'confirmed') {
    return next(new ErrorResponse('Cannot cancel order in this status', 400));
  }

  order.status = 'cancelled';
  await order.save();

  res.status(200).json({ success: true, data: order });
});

export default {
  getRentalOrders,
  getRentalOrder,
  createRentalOrder,
  updateOrderStatus,
  cancelOrder
};

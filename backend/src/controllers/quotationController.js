import Quotation from "../models/Quotation.js";
import Product from "../models/Product.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import ErrorResponse from "../utils/errorResponse.js";

export const getQuotations = asyncHandler(async (req, res, next) => {
  const query = {};

  if (req.user.role === "customer") {
    query.customer = req.user._id;
  }

  if (req.user.role === "vendor") {
    query.vendor = req.user._id;
  }

  const quotations = await Quotation.find(query)
    .sort("-createdAt");

  res.status(200).json({
    success: true,
    data: quotations
  });
});

export const getQuotation = asyncHandler(async (req, res, next) => {
  const quotation = await Quotation.findById(req.params.id);

  if (!quotation) {
    return next(new ErrorResponse("Quotation not found", 404));
  }

  if (
    req.user.role === "customer" &&
    !quotation.customer.equals(req.user._id)
  ) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  if (
    req.user.role === "vendor" &&
    !quotation.vendor.equals(req.user._id)
  ) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  res.status(200).json({
    success: true,
    data: quotation
  });
});

export const createQuotation = asyncHandler(async (req, res, next) => {
  const itemsInput = req.body.items;
  const notes = req.body.notes;
  const discount = req.body.discount || 0;

  if (!itemsInput || itemsInput.length === 0) {
    return next(new ErrorResponse("Add at least one product", 400));
  }

  const items = [];
  let vendorId = null;
  let subtotal = 0;

  for (const item of itemsInput) {
    const product = await Product.findById(item.product);

    if (!product) {
      return next(new ErrorResponse("Product not found", 404));
    }

    if (!vendorId) {
      vendorId = product.vendor;
    }

    const start = new Date(item.startDate);
    const end = new Date(item.endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const totalPrice = days * item.pricePerDay * item.quantity;

    subtotal += totalPrice;

    items.push({
      product: product._id,
      productName: product.name,
      quantity: item.quantity,
      startDate: item.startDate,
      endDate: item.endDate,
      pricePerDay: item.pricePerDay,
      totalPrice
    });
  }

  const quotation = await Quotation.create({
    customer: req.user._id,
    vendor: vendorId,
    items,
    subtotal,
    discount,
    total: subtotal - discount,
    notes,
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  });

  res.status(201).json({
    success: true,
    data: quotation
  });
});

export const updateQuotation = asyncHandler(async (req, res, next) => {
  const quotation = await Quotation.findById(req.params.id);

  if (!quotation) {
    return next(new ErrorResponse("Quotation not found", 404));
  }

  if (!quotation.customer.equals(req.user._id)) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  if (quotation.status !== "draft") {
    return next(new ErrorResponse("Only draft quotations can be updated", 400));
  }

  if (req.body.notes !== undefined) {
    quotation.notes = req.body.notes;
  }

  if (req.body.discount !== undefined) {
    quotation.discount = req.body.discount;
    quotation.total = quotation.subtotal - quotation.discount;
  }

  await quotation.save();

  res.status(200).json({
    success: true,
    data: quotation
  });
});

export const confirmQuotation = asyncHandler(async (req, res, next) => {
  const quotation = await Quotation.findById(req.params.id);

  if (!quotation) {
    return next(new ErrorResponse("Quotation not found", 404));
  }

  if (!quotation.customer.equals(req.user._id)) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  quotation.status = "confirmed";
  await quotation.save();

  res.status(200).json({
    success: true,
    data: quotation
  });
});

export const cancelQuotation = asyncHandler(async (req, res, next) => {
  const quotation = await Quotation.findById(req.params.id);

  if (!quotation) {
    return next(new ErrorResponse("Quotation not found", 404));
  }

  if (
    !quotation.customer.equals(req.user._id) &&
    !quotation.vendor.equals(req.user._id)
  ) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  quotation.status = "cancelled";
  await quotation.save();

  res.status(200).json({
    success: true,
    data: quotation
  });
});

export const deleteQuotation = asyncHandler(async (req, res, next) => {
  const quotation = await Quotation.findById(req.params.id);

  if (!quotation) {
    return next(new ErrorResponse("Quotation not found", 404));
  }

  if (!quotation.customer.equals(req.user._id)) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  if (quotation.status !== "draft" && quotation.status !== "cancelled") {
    return next(new ErrorResponse("Cannot delete confirmed quotation", 400));
  }

  await Quotation.deleteOne({ _id: quotation._id });

  res.status(200).json({
    success: true,
    message: "Quotation deleted"
  });
});

export default {
  getQuotations,
  getQuotation,
  createQuotation,
  updateQuotation,
  confirmQuotation,
  cancelQuotation,
  deleteQuotation
};
import Product from "../models/Product.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import ErrorResponse from "../utils/errorResponse.js";
export const getProducts = asyncHandler(async (req, res, next) => {
  const products = await Product.find({ isPublished: true });

  res.status(200).json({
    success: true,
    data: products
  });
});

export const getProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new ErrorResponse("Product not found", 404));
  }

  res.status(200).json({
    success: true,
    data: product
  });
});

export const createProduct = asyncHandler(async (req, res, next) => {
  req.body.vendor = req.user.id;

  const product = await Product.create(req.body);

  res.status(201).json({
    success: true,
    data: product
  });
});

export const updateProduct = asyncHandler(async (req, res, next) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    return next(new ErrorResponse("Product not found", 404));
  }

  if (product.vendor.toString() !== req.user.id) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    data: product
  });
});



export const deleteProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new ErrorResponse("Product not found", 404));
  }

  if (product.vendor.toString() !== req.user.id) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  await product.deleteOne();

  res.status(200).json({
    success: true,
    message: "Product deleted"
  });
});

export const calculatePrice = asyncHandler(async (req, res, next) => {
  const startDate = new Date(req.body.startDate);
  const endDate = new Date(req.body.endDate);

  if (!startDate || !endDate) {
    return next(new ErrorResponse("Please provide start and end dates", 400));
  }

  if (endDate <= startDate) {
    return next(new ErrorResponse("End date must be after start date", 400));
  }

  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new ErrorResponse("Product not found", 404));
  }

  const milliseconds = endDate - startDate;
  const days = Math.ceil(milliseconds / (1000 * 60 * 60 * 24));

  const totalPrice = days * product.dailyPrice;

  res.status(200).json({
    success: true,
    data: {
      days,
      pricePerDay: product.dailyPrice,
      totalPrice
    }
  });
});

export const checkAvailability = asyncHandler(async (req, res, next) => {
  const startDate = new Date(req.body.startDate);
  const endDate = new Date(req.body.endDate);
  const quantityRequested = req.body.quantity || 1;

  if (!startDate || !endDate) {
    return next(new ErrorResponse("Please provide start and end dates", 400));
  }

  if (endDate <= startDate) {
    return next(new ErrorResponse("End date must be after start date", 400));
  }

  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new ErrorResponse("Product not found", 404));
  }

  const reservations = await Reservation.find({
    product: product._id,
    startDate: { $lt: endDate },
    endDate: { $gt: startDate }
  });

  let reservedQuantity = 0;

  for (const reservation of reservations) {
    reservedQuantity += reservation.quantity;
  }

  const availableQuantity = product.quantity - reservedQuantity;
  const isAvailable = availableQuantity >= quantityRequested;

  res.status(200).json({
    success: true,
    data: {
      available: isAvailable,
      availableQuantity
    }
  });
});
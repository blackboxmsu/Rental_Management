import Invoice from "../models/Invoice.js";
import RentalOrder from "../models/RentalOrder.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import ErrorResponse from "../utils/errorResponse.js";

export const getInvoices = asyncHandler(async (req, res, next) => {
  const query = {};

  if (req.user.role === "customer") {
    query.customer = req.user._id;
  }

  if (req.user.role === "vendor") {
    query.vendor = req.user._id;
  }

  const invoices = await Invoice.find(query)
    .sort("-createdAt");

  res.status(200).json({
    success: true,
    data: invoices
  });
});

export const getInvoice = asyncHandler(async (req, res, next) => {
  const invoice = await Invoice.findById(req.params.id);

  if (!invoice) {
    return next(new ErrorResponse("Invoice not found", 404));
  }

  if (
    req.user.role === "customer" &&
    !invoice.customer.equals(req.user._id)
  ) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  if (
    req.user.role === "vendor" &&
    !invoice.vendor.equals(req.user._id)
  ) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  res.status(200).json({
    success: true,
    data: invoice
  });
});

export const createInvoice = asyncHandler(async (req, res, next) => {
  const rentalOrderId = req.body.rentalOrderId;

  const order = await RentalOrder.findById(rentalOrderId);

  if (!order) {
    return next(new ErrorResponse("Order not found", 404));
  }

  if (
    req.user.role === "vendor" &&
    !order.vendor.equals(req.user._id)
  ) {
    return next(new ErrorResponse("Not authorized", 403));
  }

  const existingInvoice = await Invoice.findOne({
    rentalOrder: order._id
  });

  if (existingInvoice) {
    return next(new ErrorResponse("Invoice already exists", 400));
  }

  const items = order.items.map(item => ({
    name: item.name,
    quantity: item.quantity,
    price: item.totalPrice / item.quantity,
    total: item.totalPrice
  }));

  const subtotal = order.subtotal;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  const invoice = await Invoice.create({
    rentalOrder: order._id,
    customer: order.customer,
    vendor: order.vendor,
    items,
    subtotal,
    tax,
    total
  });

  res.status(201).json({
    success: true,
    data: invoice
  });
});

export const addPayment = asyncHandler(async (req, res, next) => {
  const invoice = await Invoice.findById(req.params.id);

  if (!invoice) {
    return next(new ErrorResponse("Invoice not found", 404));
  }

  const amount = Number(req.body.amount);

  if (!amount || amount <= 0) {
    return next(new ErrorResponse("Invalid payment amount", 400));
  }

  invoice.paidAmount += amount;

  if (invoice.paidAmount >= invoice.total) {
    invoice.paymentStatus = "paid";
  }

  await invoice.save();

  res.status(200).json({
    success: true,
    data: invoice
  });
});

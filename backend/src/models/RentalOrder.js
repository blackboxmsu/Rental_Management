import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  name: String,
  quantity: Number,
  startDate: Date,
  endDate: Date,
  totalPrice: Number
});

const rentalOrderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    items: [orderItemSchema],

    subtotal: {
      type: Number,
      required: true
    },

    lateReturnFees: {
      type: Number,
      default: 0
    },

    quotation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "quatation",
      required: true
    },
    invoice: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "invoice",
      required: true
    },
    damageCharges: {
      type: Number,
      default: 0
    },

    total: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: [
        "draft",
        "confirmed",
        "picked-up",
        "partially-returned",
        "completed",
        "cancelled"
      ],
      default: "draft"
    },
    deliveryAddress: String,
    pickupInstructions: String,
    taxAmount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

import Reservation from './Reservation.js';

// ... existing code ...

rentalOrderSchema.methods.createReservations = async function () {
  const reservations = this.items.map(item => ({
    product: item.product,
    startDate: item.startDate,
    endDate: item.endDate,
    quantity: item.quantity,
    status: 'confirmed'
  }));

  await Reservation.insertMany(reservations);
};

const RentalOrder = mongoose.model("RentalOrder", rentalOrderSchema);
export default RentalOrder;

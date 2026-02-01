import mongoose from "mongoose";
import Product from "./Product.js";
import Reservation from "./Reservation.js";

const quotationItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  productName: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  pricePerDay: {
    type: Number,
    required: true
  },
  totalPrice: {
    type: Number,
    required: true
  }
});

const quotationSchema = new mongoose.Schema(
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

    items: [quotationItemSchema],

    subtotal: {
      type: Number,
      required: true
    },

    discount: {
      type: Number,
      default: 0
    },

    total: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: ["draft", "confirmed", "cancelled"],
      default: "draft"
    },

    convertedToOrder: {
      type: Boolean,
      default: false
    },

    rentalOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RentalOrder"
    },

    notes: String,

    validUntil: Date
  },
  { timestamps: true }
);

quotationSchema.methods.validateAvailability = async function () {
  const errors = [];

  for (const item of this.items) {
    const product = await Product.findById(item.product);
    if (!product) {
      errors.push(`Product ${item.productName} not found`);
      continue;
    }

    const reservations = await Reservation.find({
      product: item.product,
      startDate: { $lt: item.endDate },
      endDate: { $gt: item.startDate },
      status: { $ne: 'cancelled' }
    });

    const reservedQuantity = reservations.reduce((sum, res) => sum + res.quantity, 0);
    const availableQuantity = product.quantity - reservedQuantity;

    if (availableQuantity < item.quantity) {
      errors.push(`Product ${item.productName} is not available for the selected dates. Available: ${availableQuantity}`);
    }
  }

  return { valid: errors.length === 0, errors };
};

const Quotation = mongoose.model("Quotation", quotationSchema);
export default Quotation;

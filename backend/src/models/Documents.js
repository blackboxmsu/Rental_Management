import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  name: String,
  quantity: Number
});

const pickupSchema = new mongoose.Schema(
  {
    rentalOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RentalOrder",
      required: true
    },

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

    items: [itemSchema],

    pickupDate: {
      type: Date,
      default: Date.now
    },

    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending"
    }
  },
  { timestamps: true }
);

const returnSchema = new mongoose.Schema(
  {
    rentalOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RentalOrder",
      required: true
    },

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

    items: [itemSchema],

    returnDate: {
      type: Date,
      default: Date.now
    },

    lateFee: {
      type: Number,
      default: 0
    },

    damageCharge: {
      type: Number,
      default: 0
    },

    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending"
    }
  },
  { timestamps: true }
);

const PickupDocument = mongoose.model("PickupDocument", pickupSchema);
const ReturnDocument = mongoose.model("ReturnDocument", returnSchema);

export { PickupDocument, ReturnDocument };

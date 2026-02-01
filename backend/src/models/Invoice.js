import mongoose from "mongoose";

const invoiceItemSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  price: Number,
  total: Number
});

const invoiceSchema = new mongoose.Schema(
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

    items: [invoiceItemSchema],

    subtotal: {
      type: Number,
      required: true
    },

    tax: {
      type: Number,
      default: 0
    },

    total: {
      type: Number,
      required: true
    },

    paidAmount: {
      type: Number,
      default: 0
    },

    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid"],
      default: "unpaid"
    }
  },
  { timestamps: true }
);

const Invoice = mongoose.model("Invoice", invoiceSchema);
export default Invoice;

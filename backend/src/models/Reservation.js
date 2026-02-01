import mongoose from 'mongoose';
const reservationSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  startDate: Date,
  endDate: Date,
  quantity: Number,
  status: String
});
const Reservation = mongoose.model("Reservation", reservationSchema);
export default Reservation;
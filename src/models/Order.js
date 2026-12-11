import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    username:   { type: String, required: true },
    orderData:  { type: Array,  required: true },
    orderDate:  { type: String },
    paymentId:  { type: String },
    paid:       { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
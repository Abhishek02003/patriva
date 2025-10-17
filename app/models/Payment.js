import mongoose from "mongoose";    
import Razorpay from "razorpay";
const PaymentSchema = new mongoose.Schema({
    username: { type: String, required: true },
    oid: { type: String, required: true },
    to_user: { type: String, required: true },
    amount: { type: Number, required: true },
    message: { type: String },
    name: { type: String },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    done: { type: Boolean, default: false },
});
const Payment = mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);
export default Payment;
import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/app/models/Payment";
import connectDB from "@/db/connectDB";
import User from "@/app/models/User";

export const POST = async (req) => {
  await connectDB();
  let body = await req.formData(); // Correct method
  body = Object.fromEntries(body);

  // Check if razorpay_order_id is present
  if (!body.razorpay_order_id) {
    return NextResponse.json({ success: false, message: "Order Id missing" }, { status: 400 });
  }

  let p = await Payment.findOne({ oid: body.razorpay_order_id }); // Correct model and method
  if (!p) {
    return NextResponse.json({ success: false, message: "Order Id not found" }, { status: 404 });
  }

  let user = await User.findOne({ username: p.to_user });
  const secret = user.razorpaysecret;

  let xx = validatePaymentVerification(
    {
      order_id: body.razorpay_order_id,
      payment_id: body.razorpay_payment_id
    },
    body.razorpay_signature,
    secret
  );

  if (xx) {
    const updatePayment = await Payment.findOneAndUpdate(
      { oid: body.razorpay_order_id },
      { done: true }, // Use boolean true
      { new: true }
    );
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_URL}/${updatePayment.to_user}?paymentdone=true`
    );
  } else {
    return NextResponse.json(
      { error: "payment verification failed" },
      { status: 400 }
    );
  }
};
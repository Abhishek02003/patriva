"use server";
import Razorpay from "razorpay";
import payment from "@/app/models/Payment";
import connectDB from "@/db/connectDB";
import User from "@/app/models/User";

export const initiate = async (amount, to_user, paymentform) => {
  await connectDB();
  let user = await User.findOne({ username: to_user });
  const secret = user.razorpaysecret;
  const instance = new Razorpay({
    key_id: user.razorpayid,
    key_secret: secret,
  });

  const amountInPaise = Math.round(Number(amount));

  const options = {
    amount: amountInPaise,
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
    notes: {
      name: paymentform.name,
        message: paymentform.message,
      },
    };

  let x = await instance.orders.create(options);

  await payment.create({
    oid: x.id,
    username: to_user,
    to_user: to_user,
    amount: amount,
    name: paymentform.name,
    message: paymentform.message,
  });

  return x;
};

  export const fetchuser = async (identifier) => {
    await connectDB();
    // Try username first; if not found and it looks like an email, try email
    let user = await User.findOne({ username: identifier }).lean();
    if (!user && typeof identifier === 'string' && identifier.includes('@')) {
      user = await User.findOne({ email: identifier }).lean();
    }
    if (!user) return null;
    return {
      ...user,
      _id: user._id.toString(),
      createdAt: user.createdAt?.toISOString?.() || user.createdAt,
    };
  };

export const fetchpayments = async (username) => {
    await connectDB();
    const payments = await payment
      .find({ to_user: username, done: true })
      .sort({ amount: -1 })
      .lean();
    return payments.map((p) => ({
      ...p,
      _id: p._id.toString(),
      createdAt: p.createdAt?.toISOString?.() || p.createdAt,
    }));
  };

  // exported and fixed updateUser
export const updateUser = async (data, oldusername) => {
    try {
      await connectDB();

      // `data` is expected to be a plain object (from client)
      const ndata = { ...data };

      // If username changed, check availability
      if (ndata.username && ndata.username !== oldusername) {
        const exists = await User.findOne({ username: ndata.username });
        if (exists) {
          return { error: "Username already exists" };
        }
      }

    // Update the user by original username to avoid accidental cross-account edits
    const userResult = await User.updateOne({ username: oldusername }, { $set: ndata });
    if (userResult.matchedCount === 0) {
      return { error: "User not found" };
    }

    // If username changed, propagate to payments for this creator
    if (ndata.username && ndata.username !== oldusername) {
      await payment.updateMany(
        { to_user: oldusername },
        { $set: { username: ndata.username, to_user: ndata.username } }
      );
    }

    return { success: true };
    } catch (error) {
      console.error("Update user error:", error);
      return { error: "Failed to update user" };
    }
};
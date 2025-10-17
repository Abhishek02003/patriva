import PaymentPage from "@/components/PaymentPage";
import React from "react";
import {notFound} from "next/navigation";
import User from "@/app/models/User";
import connectDB from "@/db/connectDB";

export default async function username({ params }) {
  const { username } = await params; // await params before using properties
  const checkuser = async () => {
    await connectDB();
    const user = await User.findOne({ username: username });
    if (!user) {
      return notFound();
    }
  }
  await checkuser();
  return (
    <>
      <PaymentPage username={username} />
    </>
  );
}
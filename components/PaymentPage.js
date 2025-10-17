"use client";
import React, { useEffect } from "react";
import Script from "next/script";
import { initiate } from "@/actions/useractions";
import { useSession } from "next-auth/react";
import { fetchuser, fetchpayments } from "@/actions/useractions";

const PaymentPage = ({ username }) => {
  const { data: session } = useSession();
  const [paymentform, setpaymentform] = React.useState({
    name: "",
    message: "",
    amount: "",
  });
  const [currentuser, setcurrentuser] = React.useState({});
  const [payments, setpayments] = React.useState([]);
  useEffect(() => {
    getData();
  }, [username]);

  const getData = async () => {
    let u = await fetchuser(username);
    setcurrentuser(u);
    let dbpayments = await fetchpayments(username);
    // process dbpayments if needed here  
    setpayments(dbpayments);
    console.log(u, dbpayments);
  };

  // Track if form is submitting
  const [submitting, setSubmitting] = React.useState(false);

  const handleChange = (e) => {
    setpaymentform({ ...paymentform, [e.target.name]: e.target.value });
  };

  // Check if all fields are filled
  const isFormValid =
    paymentform.name.trim() !== "" &&
    paymentform.message.trim() !== "" ;

  const pay = async (amount) => {
    if (!isFormValid) {
      alert("Please fill all fields before making a payment.");
      return;
    }
    setSubmitting(true);
    try {
      let a = await initiate(amount, username, paymentform);
      let order_id = a.id;

      const publicKey = currentuser?.razorpayid || user?.razorpayid;
      if (!publicKey) {
        alert("Razorpay key is not configured. Please set it in profile or env.");
        return;
      }

      var options = {
        key: publicKey,
        amount: amount,
        currency: "INR",
        name: "Patriva",
        description: "Test Transaction",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGKEmoRH-seLomcpwH_ORfnvc_7Y9uh9GKKg&s",
        order_id: order_id,
        // Use handler so it also works in local/dev without public callback URL
        handler: async function (response) {
          try {
            const body = new URLSearchParams({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            });
            const res = await fetch("/api/razorpay", {
              method: "POST",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body,
            });
            if (res.redirected) {
              window.location.href = res.url;
            } else {
              const data = await res.json();
              if (!res.ok) {
                alert(data?.error || "Payment verification failed");
              }
            }
          } catch (err) {
            alert("Payment verification request failed");
          }
        },
        prefill: {
          name: paymentform.name,
          email: session?.user?.email || "",
          contact: "",
        },
        notes: {
          address: "Razorpay Corporate Office",
        },
        theme: {
          color: "#3399cc",
        },
      };
      if (typeof window !== "undefined" && window.Razorpay) {
        var rzp1 = new window.Razorpay(options);
        rzp1.open();
      } else {
        alert("Razorpay SDK not loaded");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      pay(Number(paymentform.amount) * 100); // convert to paise
    }
  };

  // Helper for quick pay buttons
  const handleQuickPay = (amount) => {
    setpaymentform((prev) => ({
      ...prev,
      amount: (amount / 100).toString(),
    }));
    // Only pay if all fields are filled
    if (paymentform.name.trim() && paymentform.message.trim()) {
      pay(amount);
    } else {
      alert("Please fill your name and message before making a payment.");
    }
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      <div className="cover w-full relative">
        <img
          className="object-cover w-full h-[55vh]"
          src={currentuser?.coverpic || "/placeholder-cover.jpg"}
          alt=""
        />
        <div className="absolute -bottom-15 right-[46%]">
          <img
            width={120}
            height={120}
            className="border-2 border-gray-600 rounded-2xl"
            src={currentuser?.profilepic || "/placeholder-profile.jpg"}
            alt=""
          />
        </div>
      </div>
      <div className="info flex items-center justify-center pt-20 flex-col gap-1 ">
        <div className="font-bold text-4xl">@{username}</div>
        <div className="text-slate-300">Help {currentuser?.name || username} to achieve their goals</div>
        <div className="text-slate-400">
          {payments.length > 0 ? `${payments.length} payments . ₹${payments.reduce((acc, P) => acc + P.amount, 0)/100} total` : "No payments yet"}
        </div>
        <div className="payment flex gap-3 w-[80%] mt-3">
          <div className="supporters w-1/2 bg-gray-900 rounded-lg gap-1 p-8 flex flex-col">
            {/* show list of all supporters as leaderboard */}
            <h2 className="text-2xl font-bold my-5 ">Supporters</h2>
            <ul className="flex flex-col gap-3 max-h-[300px] ">
              {/* ...supporters list... */}
              {payments.length == 0 && <li>No supporters yet</li>}
              {payments.map((P,i)=>{
                return <li className="flex items-center " key={P._id ? String(P._id) : i}>
                <img width={22} src="avatat.gif" alt="" />{" "}
                <span className="overflow-x-hidden">
                  {P.name} donated <span className="font-bold">₹{P.amount/100}</span> with a
                  message "{P.message}"
                </span>
              </li>
               })}
              {/* ...repeat as needed... */}
            </ul>
          </div>
          <div className="makepayments w-1/2 bg-gray-900 rounded-lg p-10">
            <h2 className="font-bold text-2xl my-5">Make a Payment</h2>
            <form className="flex gap-3 flex-col" onSubmit={handleSubmit}>
              <input
                onChange={handleChange}
                value={paymentform.name}
                required
                name="name"
                type="text"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Name"
              />
              <input
                onChange={handleChange}
                value={paymentform.message}
                name="message"
                required
                type="text"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Message"
              />
              <input
                onChange={handleChange}
                value={paymentform.amount}
                name="amount"
                required
                type="number"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Amount"
                min="1"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-md shadow-blue-700/40 transition-all text-sm"
                disabled={!isFormValid || submitting}
              >
                {submitting ? "Processing..." : "Pay"}
              </button>
            </form>
            {/* or choose from these Amounts */}
            <div className="flex gap-3 mt-5">
              <button
                className="bg-slate-800 p-3 rounded-lg"
                type="button"
                onClick={() => handleQuickPay(1000)}
                disabled={
                  !paymentform.name.trim() ||
                  !paymentform.message.trim() ||
                  submitting
                }
              >
                Pay ₹10
              </button>
              <button
                className="bg-slate-800 p-3 rounded-lg"
                type="button"
                onClick={() => handleQuickPay(2000)}
                disabled={
                  !paymentform.name.trim() ||
                  !paymentform.message.trim() ||
                  submitting
                }
              >
                Pay ₹20
              </button>
              <button
                className="bg-slate-800 p-3 rounded-lg"
                type="button"
                onClick={() => handleQuickPay(3000)}
                disabled={
                  !paymentform.name.trim() ||
                  !paymentform.message.trim() ||
                  submitting
                }
              >
                Pay ₹30
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
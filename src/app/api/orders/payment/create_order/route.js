import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { success: false, message: "Razorpay credentials are not configured on the server." },
        { status: 503 }
      );
    }

    const { amount } = await req.json(); // amount in rupees
    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { success: false, message: "A valid payment amount is required." },
        { status: 400 }
      );
    }

    const Razorpay = (await import("razorpay")).default;
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });

    const order = await razorpay.orders.create({
      amount:   Math.round(amount * 100), // convert to paise
      currency: "INR",
      receipt:  `receipt_${Date.now()}`,
    });

    return NextResponse.json({ success: true, order, keyId });
  } catch (err) {
    console.error("Razorpay order error:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
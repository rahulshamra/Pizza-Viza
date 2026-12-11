import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import Order from "@/models/Order";

// Save a new order (checkout) for a user, appending to their order history.
export async function POST(req) {
  try {
    // FIX: Front-end se aane wali exact keys ko destructure kiya
    const { username, orderData, orderDate, paymentId } = await req.json();
   

    // Validation checks matching the new variables
    if (!username || !Array.isArray(orderData) || orderData.length === 0) {
      return NextResponse.json(
        { success: false, message: "Order is missing required data." },
        { status: 400 }
      );
    }

    await connectDB();

    const orderWithDetails = [{ order_date: orderDate, paymentId }, ...orderData];

    const existing = await Order.findOne({ username: username });
    if (existing) {
      await Order.findOneAndUpdate(
        { username: username },
        { $push: { orderData: orderWithDetails } }
      );
    } else {
      await Order.create({ username: username, orderData: [orderWithDetails] });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[orders] error:", error);
    return NextResponse.json(
      { success: false, message: "Could not save the order." },
      { status: 500 }
    );
  }
}

// Fetch a user's order history (This remains the same)
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    if (!username) {
      return NextResponse.json(
        { success: false, message: "Username is required." },
        { status: 400 }
      );
    }

    await connectDB();

    const order = await Order.findOne({ username });
    if (!order) {
      return NextResponse.json({ success: true, orderData: [] });
    }

    return NextResponse.json({ success: true, orderData: order.orderData });
  } catch (error) {
    console.error("[orders] error:", error);
    return NextResponse.json(
      { success: false, message: "Could not load orders." },
      { status: 500 }
    );
  }
}
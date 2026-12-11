import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import NewListing from "@/models/NewListing";

export const dynamic = "force-dynamic";

export async function GET() {
  await connectDB();
  const Listings = await NewListing.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ success: true, Listings });
}


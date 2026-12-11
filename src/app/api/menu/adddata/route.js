import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import NewListing from "@/models/NewListing";

/**
 * One-off helper for loading menu data into MongoDB. POST an array of menu
 * item objects (matching the piazzadata schema) as the JSON body.
 */
export async function POST(req) {
  try {
    
    const menuData = await req.json();
    await connectDB();
    const inserted = await NewListing.insertMany(menuData);
    return NextResponse.json({ success: true, count: inserted.length });
  } catch (error) {
    console.error("[menu/seed] error:", error);
    return NextResponse.json(
      { success: false, message: "Could not seed the menu." },
      { status: 500 }
    );
  }
}

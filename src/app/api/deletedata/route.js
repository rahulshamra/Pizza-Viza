import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import NewListing from "@/models/NewListing";

export async function DELETE() {
  try {
    await connectDB();

    const result = await NewListing.deleteMany({});

    return NextResponse.json({
      success: true,
      message: "All menu items deleted successfully.",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error("[menu/delete] error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Could not delete menu items.",
      },
      { status: 500 }
    );
  }
}
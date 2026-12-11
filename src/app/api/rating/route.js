import { NextResponse } from "next/server";
import mongoose from "mongoose";
import NewListing from "@/models/NewListing";
import { connectDB } from "@/lib/db/connect";
export async function POST(req) {
  try {
    const { productId, username, stars, review } = await req.json();
    if (!productId || !username || !stars) {
      return NextResponse.json(
        { error: "productId, username and stars are required." },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { error: "Invalid productId." },
        { status: 400 }
      );
    }

    await connectDB();
    const listing = await NewListing.findById(productId);
    if (!listing) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const existingReview = listing.rating.find((r) => r.username === username);

    if (existingReview) {
      existingReview.stars = stars;
      existingReview.review = review;
    } else {
      listing.rating.push({ username, stars, review });
    }

    await listing.save();

    return NextResponse.json(
      { message: "Review submitted successfully.", rating: listing.rating },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error submitting review:", error);
    return NextResponse.json(
      { error: "Something went wrong while submitting the review." },
      { status: 500 }
    );
  }
}
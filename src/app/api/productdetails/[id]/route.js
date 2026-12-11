import { connectDB } from "@/lib/db/connect";
import { NextResponse } from "next/server";
import NewListing from "@/models/NewListing";
export async function GET(request, { params }) {
  try {
    await connectDB();
    // Next.js App Router me params ko await karna standard hai
        const { id } = await params;
    const menuItem = await NewListing.findById(id);

    if (!menuItem) {
      return NextResponse.json(
        { message: "Artisan pizza not found in our trattoria menu!" },
        { status: 404 }
      );
    }

    return NextResponse.json(menuItem, { status: 200 });
  } catch (error) {
    console.error("Error fetching menu item:", error);
    return NextResponse.json(
      { message: "Server error occurred while fetching pizza details." },
      { status: 500 }
    );
  }
}

// 2. POST: Submit a Guest Review & Recalculate Ratings
export async function POST(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
 
    
    // Request body se data nikalna
    const { name, rating, comment } = await request.json();

    // Validation
    if (!rating || !comment) {
      return NextResponse.json(
        { message: "Rating and comment are required!" },
        { status: 400 }
      );
    }

    const menuItem = await Menu.findById(id);

    if (!menuItem) {
      return NextResponse.json(
        { message: "Pizza not found to add review!" },
        { status: 404 }
      );
    }

    // Naya review object construct karna
    const newReview = {
      name: name || "Anonymous Guest",
      rating: Number(rating),
      comment,
      createdAt: new Date(),
    };

    // Array me push karna
    menuItem.reviews.push(newReview);

    // Total reviews count update karna
    menuItem.numReviews = menuItem.reviews.length;

    // Average rating nikalna (Math logic fix taaki floating point issue na ho)
    const totalRatingSum = menuItem.reviews.reduce((acc, item) => item.rating + acc, 0);
    menuItem.rating = Number((totalRatingSum / menuItem.reviews.length).toFixed(1));

    // Database me save karna
    await menuItem.save();

    return NextResponse.json(
      { message: "Review added successfully!", updatedItem: menuItem },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error adding review:", error);
    return NextResponse.json(
      { message: "Failed to submit feedback. Please try again." },
      { status: 500 }
    );
  }
}
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    await connectDB();

    const deleted = await Listing.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, id }, { status: 200 });
  } catch (err) {
    console.error("Error deleting listing:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
// app/api/admin/NewListings/route.js
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import NewListing from "@/models/NewListing";
import { verifyAdminToken } from "@/lib/auth/jwt";
import { uploadToCloudinary } from "@/lib/Cloudinary/page";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

export async function GET(req) {
//  const token = cookies().get("adminToken")?.value;
//   if (!verifyAdminToken(token))
//     return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  await connectDB();
  const Listings = await NewListing.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ success: true, Listings });
}


export async function POST(req) {
const token = cookies().get("adminToken")?.value;
  if (!verifyAdminToken(token))
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  await connectDB();
  const data = await req.formData();
  const restaurantName = data.get("restaurantName");
  const sellerName = data.get("sellerName");
  const name = data.get("name");
  const category = data.get("category");
  const foodType = data.get("foodType");
  const description = data.get("description");
  const price = JSON.parse(data.get("price") || "{}");
  const imageFiles = data.getAll("images"); // array of File objects

  // Validate required fields
  if (!restaurantName || !name || !category || !foodType || !description) {
    return NextResponse.json({ success: false, message: "Missing required fields." }, { status: 400 });
  }
  if (!imageFiles || imageFiles.length === 0) {
    return NextResponse.json({ success: false, message: "At least one image is required." }, { status: 400 });
  }

  // Upload each image to Cloudinary
  const imageUrls = await Promise.all(
    imageFiles.map(async (file) => {
      const buffer = Buffer.from(await file.arrayBuffer());
      const filename = `${Date.now()}-${file.name.replace(/\s/g, "_")}`;
      return uploadToCloudinary(buffer, filename);
    })
  );

  const Listing = await NewListing.create({
    restaurantName,
    sellerName,
    name,
    category,
    foodType,
    description,
    price,
    images: imageUrls,
  });

  return NextResponse.json({ success: true, Listing }, { status: 201 });
}





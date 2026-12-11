import FoodList from "@/components/FoodList/page";
import { connectDB } from "@/lib/db/connect";
import NewListing from "@/models/NewListing";

export const dynamic = "force-dynamic";

export default async function Home() {
  await connectDB();
  const listings = await NewListing.find().sort({ createdAt: -1 }).lean();
  const serializableListings = JSON.parse(JSON.stringify(listings));

  return <FoodList initialData={{ Listings: serializableListings }} />;
}
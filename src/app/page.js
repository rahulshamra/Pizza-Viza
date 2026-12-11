import FoodList from "@/components/FoodList/page";

async function getFoodData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const res = await fetch(`${baseUrl}api/menu`, {
    method: "GET",
    next: { revalidate: 100 },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("Menu fetch failed:", res.status, body);
    throw new Error(`Failed to fetch data (${res.status})`);
  }
  return res.json();
}

export default async function Home() {
  const foodData = await getFoodData();
  return <FoodList initialData={foodData} />;
}
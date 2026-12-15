"use client";
import { useMemo, useState } from "react";
import Hero from "../home/Hero";
import MenuCard from "../home/MenuCard";
import CategoryFilter from "../home/CategoryFilter";

export default function FoodList({ initialData }) {
  const listings = initialData.Listings;
  const [foodType, setFoodType] = useState("");
  const categoryArray = useMemo(() => {
    const categories = new Set();
    listings.forEach((item) => {
      if (item.category) categories.add(item.category);
    });
    return [...categories];
  }, [listings]);

  return (
    <>
      <Hero />
      <div className="container mx-auto max-w-7xl pb-8">
        <CategoryFilter active={foodType} onChange={setFoodType} />

        {categoryArray.length === 0 && (
          <p className="text-flour-dim text-sm px-4 mt-6">
            The menu is empty right now. Check back soon.
          </p>
        )}

        {categoryArray.map((category) => (
          <section key={category} className="mt-6 px-3 sm:px-4">
            <h2 className="font-display text-2xl tracking-wide text-flour">
              {category}
            </h2>
            <hr className="border-flour/10 mb-4" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {listings
                .filter(
                  (item) =>
                    item.category === category &&
                    (foodType === "" || item.foodType === foodType)
                )
                .map((item) => (
                  <MenuCard key={item._id} item={item} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
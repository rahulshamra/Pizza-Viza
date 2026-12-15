"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { setCart } from "@/store/slices/cartSlice";
import FoodTypeBadge from "@/components/ui/FoodTypeBadge";
import Button from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { requestCart } from "@/lib/cart";
import toast from "react-hot-toast";


const MenuCard = ({ item }) => {
  const sizes = Object.keys(item.price || {});
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(sizes[0] || "");

  const unitPrice = item.price && size ? parseInt(item.price[size], 10) : 0;
  const lineTotal = qty * unitPrice;

  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();

  // Safe Extraction: JSON data se 'image' array read karna
  const displayImage = Array.isArray(item.images) ? item.images[0] : item.images;


  // Dynamic Page routing point match karne ke liye (id agar standard MongoDB se alag string hai)
  const productRouteId = item.id || item._id;

  // Ratings come from the rating array: [{ username, stars, review }]
  // Filter out any malformed/legacy entries missing required fields
  const reviews = Array.isArray(item.rating)
    ? item.rating.filter((r) => r && r.username && typeof r.stars === "number")
    : [];

  const numReviews = reviews.length;
  const avgRating =
    numReviews > 0
      ? reviews.reduce((sum, r) => sum + r.stars, 0) / numReviews
      : 0;

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error("Log in to add items to your cart.");
      return;
    }

    try {
      const items = await requestCart("POST", {
        item: {
          _id: item._id,
          name: item.name,
          image: displayImage,
          size,
          qty,
          unitPrice,
        },
      });
      dispatch(setCart(items));
      toast.success("Added to cart");
    } catch (error) {
      console.error("Could not add item to cart:", error);
      toast.error(error.message || "Could not add item to cart.");
    }
  };

  return (
    <div className="ticket rounded-ticket overflow-hidden border border-flour/5 hover:border-tomato/50 transition-all duration-300 bg-char-deep/40 shadow-xl group flex flex-col justify-between h-full">
      
      <div>
        {/* IMAGE CONTAINER FIX: Added explicit border-radius wrapper constraint */}
        <Link 
          href={`/${productRouteId}`} 
          className="relative block h-[180px] w-full overflow-hidden rounded-t-ticket bg-char-deep/80 sm:h-[200px]"
        >
          <Image
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            src={displayImage || "/placeholder-pizza.jpg"}
            alt={item.name}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
          />
          {/* Veg/Non-Veg Badge */}
          <FoodTypeBadge
            type={item.foodType}
            className="absolute top-3 right-3 bg-char-deep/90 backdrop-blur-md z-10 scale-95 shadow-md"
          />
        </Link>

        {/* Details Wrapper */}
        <div className="p-4 flex flex-col gap-2">
          {/* Title & Ratings Row */}
          <div className="flex justify-between items-start gap-2">
            <Link href={`/${productRouteId}`} className="hover:text-tomato transition-colors flex-1 min-w-0">
              <p className="break-words font-display text-base leading-snug tracking-wide text-flour sm:text-lg">
                {item.name}
              </p>
            </Link>
            
            {/* Rating Badge */}
            <div className="flex items-center gap-1 bg-char-deep/60 px-2 py-0.5 rounded-md border border-flour/10 shrink-0">
              <span className="text-mozzarella font-mono text-xs font-bold">★</span>
              <span className="text-flour text-xs font-semibold">
                {numReviews > 0 ? avgRating.toFixed(1) : "N/A"}
              </span>
              {numReviews > 0 && (
                <span className="text-[10px] text-flour-dim">({numReviews})</span>
              )}
            </div>
          </div>

          <p className="break-words text-sm leading-5 text-flour-dim">
            {item.description}
          </p>
        </div>
      </div>

      {/* Action Block fixed to footer area */}
      <div className="p-4 pt-0 flex flex-col gap-3">
        <hr className="border-flour/10" />

        {/* Dropdowns Configuration */}
        <div className="flex justify-between gap-2">
          <select
            className="min-h-11 min-w-0 flex-1 cursor-pointer rounded-ticket border border-flour/20 bg-char-deep px-2 py-2 text-xs text-flour transition-colors focus:border-tomato focus:outline-none"
            value={qty}
            onChange={(event) => setQty(Number(event.target.value))}
            aria-label="Quantity"
          >
            {Array.from({ length: 6 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n} className="bg-char-deep">
                Qty {n}
              </option>
            ))}
          </select>

          <select
            className="min-h-11 min-w-0 flex-1 cursor-pointer rounded-ticket border border-flour/20 bg-char-deep px-2 py-2 font-mono text-xs uppercase text-flour transition-colors focus:border-tomato focus:outline-none"
            value={size}
            onChange={(event) => setSize(event.target.value)}
            aria-label="Size"
          >
            {sizes.map((sizeOption) => (
              <option key={sizeOption} value={sizeOption} className="bg-char-deep">
                {sizeOption}
              </option>
            ))}
          </select>
        </div>

        {/* Pricing Layout */}
        <div className="flex items-center justify-between mt-1">
          <Button onClick={handleAddToCart} className="min-h-11 px-3 py-2 text-xs font-bold tracking-wide sm:px-4 sm:text-[11px] sm:tracking-wider">
            ADD TO CART
          </Button>
          <span className="font-mono text-mozzarella text-lg font-bold tracking-tight">
            ₹{lineTotal}
          </span>
        </div>
      </div>

    </div>
  );
};

export default MenuCard;
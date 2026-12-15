"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setCart } from "@/store/slices/cartSlice";
import FoodTypeBadge from "@/components/ui/FoodTypeBadge";
import Button from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { requestCart } from "@/lib/cart";
import toast from "react-hot-toast";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();

  // States for Item Data
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  // Interactive UI States
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [qty, setQty] = useState(1);

  // LIGHTBOX MODAL STATES (For full screen image view)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImgIndex, setModalImgIndex] = useState(0);

  // Fetch product data from API route
  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/productdetails/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setItem(data);
        if (data.price) {
          setSelectedSize(Object.keys(data.price)[0]);
        }
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-full items-center justify-center bg-char-deep font-display text-xl text-flour animate-pulse">
        Baking your pizza details... 🍕
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-4 bg-char-deep text-flour">
        <p className="font-display text-2xl text-tomato">404: Pizza Not Found!</p>
        <Button onClick={() => router.push("/")} className="px-4 py-2">Back to Menu</Button>
      </div>
    );
  }

  // Safe Image Array Check
  const images = Array.isArray(item.images) ? item.images : [item.images];
  const sizes = item.price ? Object.keys(item.price) : [];
  const currentPrice = item.price ? parseInt(item.price[selectedSize], 10) : 0;

  // Reviews come from the rating array: [{ username, stars, review }]
  // Filter out any malformed/legacy entries missing required fields
  const reviews = Array.isArray(item.rating)
    ? item.rating.filter((r) => r && r.username && typeof r.stars === "number")
    : [];

  const reviewCount = reviews.length;
  const avgRating =
    reviewCount > 0
      ? (reviews.reduce((sum, r) => sum + r.stars, 0) / reviewCount).toFixed(1)
      : "N/A";

  // Open Lightbox from specific index
  const openImageModal = (index) => {
    setModalImgIndex(index);
    setIsModalOpen(true);
  };

  // Lightbox Navigation Functions
  const showNextImage = (e) => {
    e.stopPropagation(); // Modal click trigger block karne ke liye
    setModalImgIndex((prev) => (prev + 1) % images.length);
  };

  const showPrevImage = (e) => {
    e.stopPropagation();
    setModalImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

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
          image: images[0],
          size: selectedSize,
          qty,
          unitPrice: currentPrice,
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
    <div className="min-h-full bg-char px-3 py-5 text-flour sm:px-4 sm:py-8 md:py-12">
      <div className="container mx-auto max-w-6xl">

        {/* Back Button */}
        <Button
          onClick={() => router.back()}
          className="min-h-11 px-4 py-2.5 text-sm font-bold tracking-wide sm:px-6 sm:py-3"
        >
          ← BACK TO MENU
        </Button>

        {/* Main Grid: Product Visuals & Meta */}
        <div className="grid grid-cols-1 gap-5 rounded-ticket border border-flour/5 bg-char-deep/30 p-3 shadow-2xl backdrop-blur-md sm:gap-8 sm:p-6 md:grid-cols-2 md:gap-12 md:p-8">

          {/* Left Side: Dynamic Image Array Gallery */}
          <div className="flex flex-col gap-4">
            {/* Main Image Container (Clickable) */}
            <div
              onClick={() => openImageModal(activeImgIndex)}
              className="group relative h-[240px] w-full cursor-zoom-in overflow-hidden rounded-ticket border border-flour/10 shadow-lg sm:h-[340px] md:h-[400px]"
            >
              <Image
                fill
                priority
                className="object-cover transition-all duration-500 group-hover:scale-102"
                src={images[activeImgIndex] || "/placeholder-pizza.jpg"}
                alt={item.name}
              />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-char-deep/80 text-flour text-xs font-mono px-3 py-1.5 rounded-full backdrop-blur-md shadow-lg border border-flour/10">
                  🔍 View Full Screen
                </span>
              </div>
              <FoodTypeBadge
                type={item.foodType}
                className="absolute top-4 right-4 bg-char-deep/90 px-3 py-1 text-xs scale-110 backdrop-blur-sm shadow-md"
              />
            </div>

            {/* Thumbnail Row always visible */}
            <div className="flex gap-3 overflow-x-auto py-2 menu-scroll">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveImgIndex(idx);
                  }}
                  className={`relative h-20 w-20 rounded-md overflow-hidden border-2 flex-shrink-0 transition-all ${
                    idx === activeImgIndex ? "border-tomato scale-95 shadow-md" : "border-flour/10 hover:border-flour/30"
                  }`}
                >
                  <Image fill className="object-cover" src={imgUrl} alt={`thumbnail-${idx}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: Configuration & Order Specs */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="mb-2 flex flex-wrap items-start justify-between gap-3">
                <h1 className="min-w-0 flex-1 break-words font-display text-2xl tracking-wide text-flour sm:text-3xl md:text-4xl">
                  {item.name}
                </h1>

                {/* Global Avg Rating Star Badge - derived from rating[] */}
                <div className="flex items-center gap-1.5 bg-char-deep px-3 py-1 rounded-ticket border border-flour/10 shrink-0 shadow-inner">
                  <span className="text-mozzarella text-sm">★</span>
                  <span className="font-mono text-sm font-bold text-flour">
                    {avgRating}
                  </span>
                  <span className="text-xs text-flour-dim">({reviewCount})</span>
                </div>
              </div>

              <p className="text-sm text-flour-dim leading-relaxed mb-6">
                {item.description}
              </p>

              <hr className="border-flour/10 my-4" />

              {/* Crust/Size Selection */}
              <div className="mb-6">
                <p className="text-xs uppercase font-mono tracking-wider text-flour-dim mb-3">Select Crust Size</p>
                <div className="flex flex-wrap gap-3">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 text-sm rounded-ticket font-medium transition-all duration-200 border ${
                        selectedSize === sz
                          ? "border-tomato bg-tomato/10 text-tomato font-bold shadow-md"
                          : "border-flour/10 bg-char-deep/50 text-flour hover:border-flour/30"
                      }`}
                    >
                      {sz} (₹{item.price[sz]})
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Configuration */}
              <div className="mb-6 max-w-[150px]">
                <p className="text-xs uppercase font-mono tracking-wider text-flour-dim mb-3">Quantity</p>
                <select
                  className="bg-char-deep border border-flour/20 rounded-ticket px-3 py-2 text-sm w-full text-flour focus:outline-none focus:border-tomato shadow-inner"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n} className="bg-char-deep">
                      {n} Packs
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price Showcase & Action Button */}
            <div className="mt-auto flex flex-col gap-3 rounded-ticket border border-flour/5 bg-char-deep/40 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-flour-dim uppercase tracking-widest">Total Price</span>
                <span className="font-mono text-2xl text-mozzarella font-bold">
                  ₹{qty * currentPrice}
                </span>
              </div>
              <Button onClick={handleAddToCart} className="min-h-11 w-full px-4 py-2.5 text-sm font-bold tracking-wide sm:w-auto sm:px-6 sm:py-3">
                ADD TO CART
              </Button>
            </div>

          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-6 rounded-ticket border border-flour/5 bg-char-deep/30 p-3 shadow-2xl backdrop-blur-md sm:mt-10 sm:p-6 md:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
            <h2 className="font-display text-xl tracking-wide text-flour sm:text-2xl">
              Customer Reviews
            </h2>
            <div className="flex items-center gap-1.5 bg-char-deep px-3 py-1 rounded-ticket border border-flour/10 shadow-inner">
              <span className="text-mozzarella text-sm">★</span>
              <span className="font-mono text-sm font-bold text-flour">{avgRating}</span>
              <span className="text-xs text-flour-dim">({reviewCount} review{reviewCount !== 1 ? "s" : ""})</span>
            </div>
          </div>

          {reviewCount === 0 ? (
            <p className="text-sm text-flour-dim">
              No reviews yet. Be the first to rate this pizza!
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {reviews.map((r, idx) => (
                <div
                  key={r._id || idx}
                  className="p-4 rounded-ticket border border-flour/10 bg-char-deep/40"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-sm font-bold text-flour">
                      {r.username}
                    </span>
                    <span className="text-mozzarella text-sm">
                      {"★".repeat(r.stars)}
                      <span className="text-flour/20">
                        {"★".repeat(5 - r.stars)}
                      </span>
                    </span>
                  </div>
                  {r.review && (
                    <p className="text-sm text-flour-dim leading-relaxed mt-1">
                      {r.review}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ========================================================================= */}
      {/* FULL SCREEN ARTISAN LIGHTBOX MODAL (Centered, Blur Background, Navigable) */}
      {/* ========================================================================= */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col justify-center items-center transition-all duration-300 animate-fadeIn"
        >
          {/* Close Action Button */}
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute top-6 right-6 text-flour-dim hover:text-tomato font-mono text-lg bg-char-deep/60 h-10 w-10 rounded-full border border-flour/10 flex items-center justify-center transition-colors shadow-lg z-50"
            aria-label="Close modal"
          >
            ✕
          </button>

          {/* Core Slider Element Container */}
          <div className="relative w-[90vw] md:w-[70vw] max-w-4xl h-[60vh] md:h-[75vh] flex items-center justify-center">

            {/* Previous Control Button (Only shows if array has multiple items) */}
            {images.length > 1 && (
              <button
                onClick={showPrevImage}
                className="absolute left-2 md:-left-16 bg-char-deep/80 hover:bg-tomato border border-flour/10 text-flour h-12 w-12 rounded-full flex items-center justify-center text-xl transition-all shadow-xl z-50 hover:scale-105 active:scale-95"
              >
                ‹
              </button>
            )}

            {/* The Centered Target Rendered Image */}
            <div className="relative w-full h-full rounded-ticket overflow-hidden shadow-2xl border border-flour/10 bg-char-deep/40" onClick={(e) => e.stopPropagation()}>
              <Image
                src={images[modalImgIndex]}
                alt={`Artisan Fullview - ${modalImgIndex + 1}`}
                fill
                priority
                className="object-contain p-2"
              />
            </div>

            {/* Next Control Button */}
            {images.length > 1 && (
              <button
                onClick={showNextImage}
                className="absolute right-2 md:-right-16 bg-char-deep/80 hover:bg-tomato border border-flour/10 text-flour h-12 w-12 rounded-full flex items-center justify-center text-xl transition-all shadow-xl z-50 hover:scale-105 active:scale-95"
              >
                ›
              </button>
            )}
          </div>

          {/* Bottom Pagination Metadata Dot Counters */}
          <div className="mt-4 flex flex-col items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <p className="font-mono text-xs text-flour-dim tracking-widest bg-char-deep/80 px-3 py-1 rounded-full border border-flour/5">
              IMAGE {modalImgIndex + 1} OF {images.length}
            </p>

            <div className="flex gap-2">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  onClick={() => setModalImgIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === modalImgIndex ? "w-6 bg-tomato" : "w-2 bg-flour/20 hover:bg-flour/40"
                  }`}
                />
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
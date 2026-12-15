"use client";
import React, { useState } from "react";
import { getClientCookie } from "@/lib/cookies/cookies";
import toast from "react-hot-toast";

const NewListingForm = ({ onSave, onCancel }) => {
  const [form, setForm] = useState({
    restaurantName: "",
    sellerName:     "",
    name:           "",
    category:       "",
    foodType:       "",
    description:    "",
    price: { small: "", medium: "", large: "" },
  });
  const [images,       setImages]       = useState([]); // File objects
  const [previews,     setPreviews]     = useState([]); // blob URLs
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handlePrice = (e) =>
    setForm((f) => ({ ...f, price: { ...f.price, [e.target.name]: e.target.value } }));

  // ── FIX: append new files instead of replacing ────────────────────────────
  const handleImages = (e) => {
    const newFiles = Array.from(e.target.files);
    if (newFiles.length === 0) return;

    const newPreviews = newFiles.map((f) => URL.createObjectURL(f));

    setImages((prev)   => [...prev, ...newFiles]);
    setPreviews((prev) => [...prev, ...newPreviews]);

    // reset input so same file can be picked again
    e.target.value = "";
  };

  // ── FIX: revoke blob URL to free memory ──────────────────────────────────
  const removeImage = (index) => {
    URL.revokeObjectURL(previews[index]); // free memory
    setImages((prev)   => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.category || !form.foodType || !form.restaurantName || !form.description) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!form.price.small && !form.price.medium && !form.price.large) {
      toast.error("Add at least one price.");
      return;
    }
    if (images.length === 0) {
      toast.error("Please upload at least one image.");
      return;
    }

    setIsSubmitting(true);
    try {
      const token    = getClientCookie("adminToken");
      const formData = new FormData();

      formData.append("restaurantName", form.restaurantName);
      formData.append("sellerName",     form.sellerName);
      formData.append("name",           form.name);
      formData.append("category",       form.category);
      formData.append("foodType",       form.foodType);
      formData.append("description",    form.description);
      formData.append("price",          JSON.stringify(form.price));
      images.forEach((file) => formData.append("images", file));

      const res = await fetch("/api/admin/listings", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const result = await res.json();

      if (result.success) {
        toast.success("Listing created!");
        // revoke all blob URLs before unmounting
        previews.forEach((url) => URL.revokeObjectURL(url));
        onSave(result.listing);
      } else {
        toast.error(result.message || "Failed to save.");
      }
    } catch {
      toast.error("Network error. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputCls =
    "min-h-11 min-w-0 rounded-ticket border border-flour/20 bg-char-deep px-3 text-base text-flour placeholder:text-flour-dim/50 outline-none transition-all focus:border-tomato sm:text-sm";

  return (
    <div className="w-full max-w-2xl">
      <h2 className="mb-5 text-base font-semibold text-flour">New Listing</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* Restaurant */}
        <div className="flex flex-col gap-3 rounded-ticket border border-flour/10 bg-char-light p-3 sm:p-4">
          <p className="text-xs font-semibold text-flour-dim uppercase tracking-widest">Restaurant</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-flour-dim">Restaurant Name *</label>
              <input name="restaurantName" value={form.restaurantName} onChange={handleChange} placeholder="e.g. Slice House" className={inputCls} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-flour-dim">Seller Name</label>
              <input name="sellerName" value={form.sellerName} onChange={handleChange} placeholder="e.g. Rahul Sharma" className={inputCls} />
            </div>
          </div>
        </div>

        {/* Product */}
        <div className="flex flex-col gap-3 rounded-ticket border border-flour/10 bg-char-light p-3 sm:p-4">
          <p className="text-xs font-semibold text-flour-dim uppercase tracking-widest">Product</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-flour-dim">Product Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Margherita Pizza" className={inputCls} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-flour-dim">Category *</label>
              <select name="category" value={form.category} onChange={handleChange} className={inputCls}>
                <option value="">Select</option>
                <option>Pizza</option><option>Pasta</option><option>Sides</option>
                <option>Beverages</option><option>Desserts</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-flour-dim">Food Type *</label>
              <select name="foodType" value={form.foodType} onChange={handleChange} className={inputCls}>
                <option value="">Select</option>
                <option>Veg</option><option>Non-Veg</option><option>Vegan</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-flour-dim">Description *</label>
            <textarea
              name="description" value={form.description} onChange={handleChange}
              placeholder="Describe the product…" rows={3}
              className="px-3 py-2 rounded-ticket bg-char-deep border border-flour/20 text-flour text-sm placeholder:text-flour-dim/30 focus:border-tomato outline-none transition-all resize-none"
            />
          </div>
        </div>

        {/* Pricing */}
        <div className="flex flex-col gap-3 rounded-ticket border border-flour/10 bg-char-light p-3 sm:p-4">
          <p className="text-xs font-semibold text-flour-dim uppercase tracking-widest">Pricing (₹)</p>
          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
            {["small", "medium", "large"].map((size) => (
              <div key={size} className="flex flex-col gap-1">
                <label className="text-[11px] text-flour-dim capitalize">{size}</label>
                <input
                  type="number" name={size} value={form.price[size]} onChange={handlePrice}
                  placeholder={size === "small" ? "199" : size === "medium" ? "299" : "399"}
                  className={inputCls + " font-mono"}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="flex flex-col gap-3 rounded-ticket border border-flour/10 bg-char-light p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-flour-dim uppercase tracking-widest">Images *</p>
            {images.length > 0 && (
              <span className="text-[10px] text-flour-dim">{images.length} file{images.length > 1 ? "s" : ""} selected</span>
            )}
          </div>

          {/* Upload area */}
          <label className="flex flex-col items-center justify-center border-[1.5px] border-dashed border-flour/20 hover:border-tomato/50 rounded-ticket p-5 cursor-pointer transition-colors bg-char-deep hover:bg-tomato/[0.02]">
            <input
              type="file"
              accept="image/png, image/jpeg, image/webp"
              multiple
              className="hidden"
              onChange={handleImages}
            />
            <span className="text-2xl mb-1">📷</span>
            <span className="text-xs text-flour-dim">Click to upload · pick more anytime</span>
            <span className="text-[10px] text-flour-dim/40 mt-0.5">PNG, JPG, WEBP · Multiple allowed</span>
          </label>

          {/* Previews */}
          {previews.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-1">
              {previews.map((url, i) => (
                <div key={i} className="relative group w-16 h-16">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`preview-${i}`}
                    className="w-full h-full rounded-ticket object-cover border border-flour/10"
                  />
                  {/* remove button */}
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-tomato text-xs font-bold leading-none text-white opacity-100 transition-opacity sm:h-4 sm:w-4 sm:text-[9px] sm:opacity-0 sm:group-hover:opacity-100"
                    aria-label="Remove image"
                  >
                    ✕
                  </button>
                  {/* index badge */}
                  <span className="absolute bottom-0.5 left-0.5 bg-black/50 text-white text-[8px] px-1 rounded">
                    {i + 1}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button" onClick={onCancel}
            className="h-9 px-4 text-xs text-flour-dim border border-flour/15 hover:border-flour/30 hover:text-flour rounded-ticket transition-all"
          >
            Cancel
          </button>
          <button
            type="submit" disabled={isSubmitting}
            className="h-9 px-5 text-xs font-semibold bg-tomato text-flour rounded-ticket hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {isSubmitting ? "Saving…" : "Save Listing"}
          </button>
        </div>

      </form>
    </div>
  );
};

export default NewListingForm;
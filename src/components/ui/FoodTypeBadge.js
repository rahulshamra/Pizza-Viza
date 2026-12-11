import React from "react";
import Image from "next/image";

const VARIANTS = {
  Veg: {
    color: "text-basil",
    icon: "/green1.png",
    label: "Veg",
  },
  "Non-Veg": {
    color: "text-marinara",
    icon: "/red.png",
    label: "Non-Veg",
  },
};

export default function FoodTypeBadge({ type, className = "" }) {
  const variant = VARIANTS[type];
  if (!variant) return null;

  return (
    <span
      className={`stamp gap-1.5 px-2.5 py-1 text-[11px] font-medium ${variant.color} ${className}`}
    >
      <Image src={variant.icon} alt="" width={12} height={12} aria-hidden />
      {variant.label}
    </span>
  );
}

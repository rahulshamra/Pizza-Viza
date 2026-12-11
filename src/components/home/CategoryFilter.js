import React from "react";
import Image from "next/image";

const FILTERS = [
  { value: "", label: "All" },
  { value: "Veg", label: "Veg", icon: "/green1.png" },
  { value: "Non-Veg", label: "Non-Veg", icon: "/red.png" },
];

const CategoryFilter = ({ active, onChange }) => {
  return (
    <div className="flex gap-3 px-4 sm:px-0 mt-6 mb-2">
      {FILTERS.map((filter) => {
        const isActive = active === filter.value;
        return (
          <button
            key={filter.value}
            onClick={() => onChange(filter.value)}
            className={`flex items-center gap-1.5 rounded-ticket px-4 py-1.5 text-sm font-medium border transition-colors ${
              isActive
                ? "border-tomato text-tomato bg-tomato/10"
                : "border-flour/20 text-flour-dim hover:border-flour/40"
            }`}
          >
            {filter.label}
            {filter.icon && (
              <Image src={filter.icon} alt="" width={14} height={14} />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;

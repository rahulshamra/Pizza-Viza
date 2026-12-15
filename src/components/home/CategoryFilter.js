import React from "react";
import Image from "next/image";

const FILTERS = [
  { value: "", label: "All" },
  { value: "Veg", label: "Veg", icon: "/green1.png" },
  { value: "Non-Veg", label: "Non-Veg", icon: "/red.png" },
];

const CategoryFilter = ({ active, onChange }) => {
  return (
    <div className="mb-2 mt-6 flex flex-wrap gap-2 px-3 sm:gap-3 sm:px-0">
      {FILTERS.map((filter) => {
        const isActive = active === filter.value;
        return (
          <button
            key={filter.value}
            onClick={() => onChange(filter.value)}
            className={`flex min-h-11 items-center gap-1.5 rounded-ticket border px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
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

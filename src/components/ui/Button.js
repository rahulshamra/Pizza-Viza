import React from "react";

const VARIANT_CLASSES = {
  primary: "bg-tomato hover:bg-tomato-dark text-flour",
  ghost:
    "border border-flour/30 hover:border-tomato hover:text-tomato text-flour",
  danger: "bg-marinara hover:bg-marinara-dark text-flour",
};

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      className={`rounded-ticket font-medium text-sm px-5 py-2.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

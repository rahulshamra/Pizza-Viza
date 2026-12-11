const Badge = ({ type }) => {
  const isVeg = (type || "").toLowerCase().replace(/[\s-]/g, "") === "veg";

  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium">
      <span
        className={`w-3 h-3 flex items-center justify-center rounded-sm border ${
          isVeg ? "border-emerald-500" : "border-tomato"
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isVeg ? "bg-emerald-500" : "bg-tomato"
          }`}
        />
      </span>
      <span className={isVeg ? "text-emerald-500" : "text-tomato"}>
        {isVeg ? "Veg" : "Non-Veg"}
      </span>
    </span>
  );
};

export default Badge;
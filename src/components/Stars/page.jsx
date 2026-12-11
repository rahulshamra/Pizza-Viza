const Stars = ({ value }) => {
  // Defensive: never trust value blindly — coerce to a safe number
  const numeric =
    typeof value === "number" && !isNaN(value) ? value : 0;

  const full = Math.round(numeric);

  return (
    <span className="text-mozzarella text-xs tracking-wider">
      {"★".repeat(Math.max(0, full))}
      {"☆".repeat(Math.max(0, 5 - full))}
      <span className="text-flour-dim ml-1">{numeric.toFixed(1)}</span>
    </span>
  );
};

export default Stars;
const StatCard = ({ label, value, sub, accent }) => (
  <div className="rounded-ticket border border-flour/10 bg-char-light p-3 sm:p-4">
    <p className="mb-1 text-xs uppercase tracking-widest text-flour-dim">{label}</p>
    <p className={`font-mono text-2xl font-bold leading-none ${
      accent === "gold"  ? "text-mozzarella" :
      accent === "tomato"? "text-tomato"     : "text-flour"
    }`}>
      {value}
    </p>
    {sub && <p className="mt-1 text-xs text-flour-dim">{sub}</p>}
  </div>
);

export default StatCard;
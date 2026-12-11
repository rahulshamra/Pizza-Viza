const StatCard = ({ label, value, sub, accent }) => (
  <div className="bg-char-light border border-flour/10 rounded-ticket p-4">
    <p className="text-[10px] uppercase tracking-widest text-flour-dim mb-1">{label}</p>
    <p className={`font-mono text-2xl font-bold leading-none ${
      accent === "gold"  ? "text-mozzarella" :
      accent === "tomato"? "text-tomato"     : "text-flour"
    }`}>
      {value}
    </p>
    {sub && <p className="text-[10px] text-flour-dim mt-1">{sub}</p>}
  </div>
);

export default StatCard;
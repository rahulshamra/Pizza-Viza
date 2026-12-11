import { useState } from "react";
import Stars from "../Stars/page";

const RatingsTab = ({ listings = [] }) => {
  const [expandedId, setExpandedId] = useState(null);

  const withRatings = listings
    .filter(l => l && l.rating?.length > 0)
    .map(l => ({
      ...l,
      avgStars:
        Math.round(
          (l.rating.reduce((s, r) => s + r.stars, 0) / l.rating.length) * 10
        ) / 10,
      reviewCount: l.rating.length,
    }))
    .sort((a, b) => b.reviewCount - a.reviewCount);

  const overallAvg = withRatings.length
    ? Math.round(
        (withRatings.reduce((s, l) => s + l.avgStars, 0) / withRatings.length) * 10
      ) / 10
    : 0;

  const totalReviews = withRatings.reduce((s, l) => s + l.reviewCount, 0);

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-char-light border border-flour/10 rounded-ticket p-4">
          <p className="text-[10px] uppercase tracking-widest text-flour-dim mb-1">
            Rated Products
          </p>
          <p className="font-mono text-2xl font-bold text-flour">{withRatings.length}</p>
        </div>
        <div className="bg-char-light border border-flour/10 rounded-ticket p-4">
          <p className="text-[10px] uppercase tracking-widest text-flour-dim mb-1">
            Total Reviews
          </p>
          <p className="font-mono text-2xl font-bold text-tomato">{totalReviews}</p>
        </div>
        <div className="bg-char-light border border-flour/10 rounded-ticket p-4">
          <p className="text-[10px] uppercase tracking-widest text-flour-dim mb-1">
            Overall Avg
          </p>
          <p className="font-mono text-2xl font-bold text-mozzarella">{overallAvg}</p>
        </div>
      </div>

      <div className="bg-char-light border border-flour/10 rounded-ticket overflow-hidden">
        <div className="px-4 py-3 border-b border-flour/10">
          <span className="text-sm font-semibold text-flour">Product Ratings</span>
        </div>

        {withRatings.length === 0 ? (
          <p className="px-4 py-8 text-center text-xs text-flour-dim">
            No ratings yet.
          </p>
        ) : (
          <div className="divide-y divide-flour/10">
            {withRatings.map(l => (
              <div key={l._id}>
                <button
                  onClick={() =>
                    setExpandedId(prev => (prev === l._id ? null : l._id))
                  }
                  className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-flour/[0.02] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm text-flour font-medium truncate">{l.name}</p>
                    <span className="text-[10px] bg-mozzarella/8 text-mozzarella border border-mozzarella/20 rounded-full px-2 py-0.5">
                      {l.restaurantName}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <Stars value={l.avgStars} />
                    <span className="text-[11px] text-flour-dim">
                      {l.reviewCount} review{l.reviewCount !== 1 ? "s" : ""}
                    </span>
                    <span className="text-flour-dim text-xs">
                      {expandedId === l._id ? "▲" : "▼"}
                    </span>
                  </div>
                </button>

                {expandedId === l._id && (
                  <div className="bg-char-deep/40 px-4 py-3 space-y-3">
                    {l.rating.map((r, i) => (
                      <div
                        key={i}
                        className="border border-flour/10 rounded-ticket p-3"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-semibold text-flour">
                            {r.username}
                          </span>
                          <Stars value={r.stars} />
                        </div>
                        {r.review && (
                          <p className="text-[11px] text-flour-dim leading-relaxed">
                            {r.review}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RatingsTab;